import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { ROADMAP_BY_SKILL } from "../data/roadmapData";
import { buildQuizSession, getQuizMeta } from "../data/quizData";

// ==========================================
// HELPER
// ==========================================

function getWeakMaterialResult(result, skillData) {
  const wrongItems =
    result?.reviewItems?.filter((item) => !item.isCorrect) || [];

  const groupedMaterials = new Map();
  const mappedQuestionIds = new Set();

  const steps = skillData?.steps ?? [];

  wrongItems.forEach((item) => {
    const relatedIds = [
      ...(Array.isArray(item.relatedStepIds) ? item.relatedStepIds : []),
      ...(item.relatedStepId ? [item.relatedStepId] : []),
    ];

    [...new Set(relatedIds)].forEach((stepId) => {
      const step = steps.find((s) => s.id === stepId);
      if (!step || step.isQuiz || step.isFinal) return;

      mappedQuestionIds.add(item.questionId);

      if (!groupedMaterials.has(stepId)) {
        groupedMaterials.set(stepId, {
          stepId,
          label: step.label,
          title: step.title,
          wrongCount: 0,
        });
      }

      groupedMaterials.get(stepId).wrongCount += 1;
    });
  });

  const materials = steps
    .filter((step) => groupedMaterials.has(step.id))
    .map((step) => groupedMaterials.get(step.id));

  return {
    materials,
    unmappedCount: wrongItems.filter(
      (item) => !mappedQuestionIds.has(item.questionId),
    ).length,
    totalWrong: wrongItems.length,
  };
}

async function getFunctionErrorMessage(error, data) {
  if (data?.error) return data.error;

  const response = error?.context;
  if (response && typeof response.json === "function") {
    try {
      const body = await response.json();
      if (body?.error) return body.error;
    } catch {
      // Gunakan pesan error umum jika response tidak bisa dibaca.
    }
  }

  return error?.message || "Terjadi kesalahan. Silakan coba lagi.";
}

async function fetchAttemptHistory(quizCode) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;
  if (!user) throw new Error("Pengguna belum login.");

  const { data, error } = await supabase
    .from("quiz_attempts")
    .select(
      `id, attempt_number, score, max_score, total_correct, total_questions, is_passed, status, completed_at`,
    )
    .eq("user_id", user.id)
    .eq("quiz_code", quizCode)
    .eq("status", "completed")
    .order("attempt_number", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

// ==========================================
// HOOK: useQuiz
//
// Mengelola seluruh state machine kuis:
//   - Riwayat percobaan (Supabase)
//   - Memulai kuis (Edge Function quiz-attempt/start)
//   - Memilih jawaban
//   - Mengumpulkan jawaban (Edge Function quiz-attempt/submit)
//   - Timer countdown dari deadline server
//   - Navigasi keluar dan review materi lemah
// ==========================================

export function useQuiz(skillId, resolvedQuizId) {
  const navigate = useNavigate();

  const skillData = ROADMAP_BY_SKILL[skillId];
  const meta = getQuizMeta(resolvedQuizId) || {};

  const totalSessionQuestions = Number(meta.questionCount) || 10;
  const passScore = meta.passScore ?? 80;
  const durationMinutes = Number(meta.durationMinutes) || 15;
  const durationSeconds = durationMinutes * 60;

  // ==========================================
  // STATE TAMPILAN
  // ==========================================

  const [phase, setPhase] = useState("before");
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // ==========================================
  // STATE PENGERJAAN KUIS
  // ==========================================

  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(durationSeconds);

  // ==========================================
  // STATE ATTEMPT DAN PROSES SERVER
  // ==========================================

  const [attemptId, setAttemptId] = useState(null);
  const [quizDeadline, setQuizDeadline] = useState(null);
  const [isStarting, setIsStarting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startError, setStartError] = useState("");
  const [submitError, setSubmitError] = useState("");

  // ==========================================
  // STATE RIWAYAT PERCOBAAN
  // ==========================================

  const [attemptHistory, setAttemptHistory] = useState({
    quizCode: null,
    attempts: [],
    loading: true,
    error: "",
  });

  // ==========================================
  // STATE HASIL KUIS
  // ==========================================

  const [result, setResult] = useState(null);
  const [showReview, setShowReview] = useState(false);
  const [showWeakMaterials, setShowWeakMaterials] = useState(false);

  // Mencegah pengiriman ganda.
  const hasSubmittedRef = useRef(false);
  const isStartingRef = useRef(false);

  // ==========================================
  // MEMUAT RIWAYAT PERCOBAAN
  // ==========================================

  useEffect(() => {
    let cancelled = false;

    fetchAttemptHistory(resolvedQuizId)
      .then((attempts) => {
        if (cancelled) return;
        setAttemptHistory({
          quizCode: resolvedQuizId,
          attempts,
          loading: false,
          error: "",
        });
      })
      .catch((error) => {
        console.error("Gagal memuat riwayat percobaan:", error);
        if (cancelled) return;
        setAttemptHistory({
          quizCode: resolvedQuizId,
          attempts: [],
          loading: false,
          error: "Riwayat percobaan gagal dimuat.",
        });
      });

    return () => {
      cancelled = true;
    };
  }, [resolvedQuizId]);

  // ==========================================
  // HANDLER: MEMULAI KUIS
  // ==========================================

  const handleStartQuiz = async () => {
    if (isStartingRef.current) return;

    isStartingRef.current = true;
    setIsStarting(true);
    setStartError("");
    setSubmitError("");

    try {
      const sessionQuestions = buildQuizSession(
        resolvedQuizId,
        totalSessionQuestions,
      );

      if (sessionQuestions.length !== totalSessionQuestions) {
        throw new Error("Data pertanyaan kuis tidak lengkap.");
      }

      const { data, error } = await supabase.functions.invoke("quiz-attempt", {
        body: { action: "start", quizCode: resolvedQuizId },
      });

      if (error || !data?.success || !data?.attemptId) {
        throw new Error(await getFunctionErrorMessage(error, data));
      }

      const startedAt = new Date(data.startedAt).getTime();
      if (!Number.isFinite(startedAt)) {
        throw new Error("Waktu mulai kuis dari server tidak valid.");
      }

      setQuestions(sessionQuestions);
      setCurrentIdx(0);
      setAnswers({});
      setAttemptId(data.attemptId);
      setResult(null);
      setShowReview(false);
      setShowWeakMaterials(false);
      setQuizDeadline(startedAt + durationSeconds * 1000);
      setTimeLeft(durationSeconds);

      hasSubmittedRef.current = false;

      setPhase("active");
    } catch (error) {
      console.error("Start quiz error:", error);
      setStartError(error.message || "Gagal memulai kuis.");
    } finally {
      isStartingRef.current = false;
      setIsStarting(false);
    }
  };

  // ==========================================
  // HANDLER: MEMILIH JAWABAN
  // ==========================================

  const handleSelectOption = (questionId, optionId) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  // ==========================================
  // HANDLER: MENGUMPULKAN KUIS
  // ==========================================

  const handleSubmitQuiz = useCallback(async () => {
    if (
      hasSubmittedRef.current ||
      isSubmitting ||
      !questions.length ||
      !attemptId
    ) {
      return;
    }

    hasSubmittedRef.current = true;
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const submittedAnswers = questions.map((item) => ({
        questionCode: item.id,
        selectedOptionId: answers[item.id] ?? null,
      }));

      const { data, error } = await supabase.functions.invoke("quiz-attempt", {
        body: {
          action: "submit",
          quizCode: resolvedQuizId,
          attemptId,
          answers: submittedAnswers,
        },
      });

      if (error || !data?.success || !Array.isArray(data?.review)) {
        throw new Error(await getFunctionErrorMessage(error, data));
      }

      const reviewMap = new Map(
        data.review.map((item) => [item.questionCode, item]),
      );

      const reviewItems = questions.map((item, idx) => {
        const serverReview = reviewMap.get(item.id);
        if (!serverReview) {
          throw new Error(`Hasil penilaian soal ${item.id} tidak ditemukan.`);
        }

        const selectedOptionId = answers[item.id] ?? null;
        const selectedIndex =
          selectedOptionId === null
            ? null
            : item.optionIds.indexOf(selectedOptionId);

        const correctIndex = item.optionIds.indexOf(serverReview.correctOptionId);
        if (correctIndex < 0) {
          throw new Error(
            `Pilihan benar soal ${item.id} tidak cocok dengan data frontend.`,
          );
        }

        return {
          number: idx + 1,
          questionId: item.id,
          question: item.question,
          options: item.options,
          selectedIndex,
          correctIndex,
          isCorrect: serverReview.isCorrect,
          explanation: item.explanation,
          relatedStepId: item.relatedStepId || null,
          relatedStepIds: item.relatedStepIds || [],
        };
      });

      const quizResult = {
        quizId: resolvedQuizId,
        attemptNumber: data.attemptNumber,
        correctCount: data.totalCorrect,
        totalQuestions: data.totalQuestions,
        scorePercent: data.score,
        passed: data.isPassed,
        reviewItems,
      };

      setResult(quizResult);
      setShowReview(false);
      setShowWeakMaterials(false);
      setPhase("after");
    } catch (error) {
      console.error("Submit quiz error:", error);
      setSubmitError(error.message || "Gagal mengumpulkan jawaban.");
      // Izinkan pengguna mencoba submit kembali jika request gagal.
      hasSubmittedRef.current = false;
    } finally {
      setIsSubmitting(false);
    }
  }, [questions, answers, attemptId, resolvedQuizId, isSubmitting]);

  // ==========================================
  // TIMER
  // ==========================================

  useEffect(() => {
    if (phase !== "active" || !quizDeadline) return;

    const timerId = window.setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil((quizDeadline - Date.now()) / 1000),
      );
      setTimeLeft(remaining);

      if (remaining <= 0) {
        handleSubmitQuiz();
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [phase, quizDeadline, handleSubmitQuiz]);

  // ==========================================
  // HANDLER: NAVIGASI DAN KELUAR
  // ==========================================

  const handleBack = () => {
    if (phase === "active") {
      setShowExitConfirm(true);
      return;
    }
    navigate(`/roadmap/${skillId}`);
  };

  const handleConfirmExit = () => {
    setShowExitConfirm(false);
    navigate(`/roadmap/${skillId}`);
  };

  const handleReviewMaterial = (stepId) => {
    navigate(`/roadmap/${skillId}/${stepId}`);
  };

  const weakMaterialResult = getWeakMaterialResult(result, skillData);

  const handleStudyAgain = () => {
    if (weakMaterialResult.materials.length > 0) {
      handleReviewMaterial(weakMaterialResult.materials[0].stepId);
      return;
    }
    if (weakMaterialResult.unmappedCount > 0) {
      setShowWeakMaterials(true);
      return;
    }
    navigate(`/roadmap/${skillId}`);
  };

  // ==========================================
  // DERIVED: DATA TAMPILAN
  // ==========================================

  const activeQuestion = questions[currentIdx] || null;
  const answeredCount = Object.keys(answers).length;

  const progressPercent = questions.length
    ? (answeredCount / questions.length) * 100
    : 0;

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
  };

  const pageSubtitle =
    phase === "before"
      ? meta.subtitle || ""
      : phase === "active"
        ? "Jawab setiap pertanyaan sebelum waktu habis."
        : "Lihat nilai dan lihat kembali jawabanmu.";

  const studyAgainLabel =
    weakMaterialResult.materials.length > 0
      ? "Pelajari materi lagi"
      : weakMaterialResult.unmappedCount > 0
        ? "Lihat materi yang perlu dipelajari"
        : result?.passed
          ? "Kembali ke roadmap"
          : "Pelajari materi lagi";

  return {
    skillData,
    meta,
    passScore,
    durationMinutes,
    totalSessionQuestions,

    phase,
    showExitConfirm,
    setShowExitConfirm,

    questions,
    currentIdx,
    setCurrentIdx,
    answers,
    activeQuestion,
    answeredCount,
    progressPercent,
    timeLeft,
    formatTime,

    isStarting,
    isSubmitting,
    startError,
    submitError,

    attemptHistory,
    resolvedQuizId,

    result,
    showReview,
    setShowReview,
    showWeakMaterials,
    setShowWeakMaterials,
    weakMaterialResult,
    studyAgainLabel,
    pageSubtitle,

    handleStartQuiz,
    handleSelectOption,
    handleSubmitQuiz,
    handleBack,
    handleConfirmExit,
    handleReviewMaterial,
    handleStudyAgain,
  };
}
