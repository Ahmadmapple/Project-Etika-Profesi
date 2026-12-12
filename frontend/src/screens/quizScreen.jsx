import { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import NavBar from "../components/navbar";
import BeforeQuiz from "../components/beforeQuiz";
import ActiveQuiz from "../components/activeQuiz";
import QuizResult from "../components/quizResult";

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

    const uniqueRelatedIds = [...new Set(relatedIds)];

    uniqueRelatedIds.forEach((stepId) => {
      const step = steps.find((step) => step.id === stepId);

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

  if (!user) {
    throw new Error("Pengguna belum login.");
  }

  const { data, error } = await supabase
    .from("quiz_attempts")
    .select(
      `
        id,
        attempt_number,
        score,
        max_score,
        total_correct,
        total_questions,
        is_passed,
        status,
        completed_at
      `,
    )
    .eq("user_id", user.id)
    .eq("quiz_code", quizCode)
    .eq("status", "completed")
    .order("attempt_number", { ascending: false });

  if (error) throw error;

  return data ?? [];
}

// ==========================================
// KOMPONEN UTAMA
// ==========================================

function QuizScreen() {
  const { skillId, quizId } = useParams();
  const resolvedQuizId = quizId || `${skillId}-03`;

  return (
    <QuizContent
      key={`${skillId}-${resolvedQuizId}`}
      skillId={skillId}
      resolvedQuizId={resolvedQuizId}
    />
  );
}

// ==========================================
// LOGIKA KUIS
// ==========================================

function QuizContent({ skillId, resolvedQuizId }) {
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
  // MEMULAI KUIS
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

      // Membuat attempt melalui Edge Function.
      const { data, error } = await supabase.functions.invoke("quiz-attempt", {
        body: {
          action: "start",
          quizCode: resolvedQuizId,
        },
      });

      if (error || !data?.success || !data?.attemptId) {
        throw new Error(await getFunctionErrorMessage(error, data));
      }

      const startedAt = new Date(data.startedAt).getTime();

      if (!Number.isFinite(startedAt)) {
        throw new Error("Waktu mulai kuis dari server tidak valid.");
      }

      // Simpan session dan attempt.
      setQuestions(sessionQuestions);
      setCurrentIdx(0);
      setAnswers({});
      setAttemptId(data.attemptId);
      setResult(null);

      setShowReview(false);
      setShowWeakMaterials(false);

      // Waktu dihitung berdasarkan waktu mulai dari server.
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
  // MEMILIH JAWABAN
  // ==========================================

  const handleSelectOption = (questionId, optionId) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  // ==========================================
  // MENGUMPULKAN KUIS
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
      // Kirim ID pertanyaan dan ID pilihan.
      // Jawaban yang tidak dipilih dikirim sebagai null.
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

      // Cocokkan hasil penilaian server dengan data soal frontend.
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

        const correctIndex = item.optionIds.indexOf(
          serverReview.correctOptionId,
        );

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

      // Nilai dan status lulus sepenuhnya berasal dari server.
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

      // Mengizinkan pengguna mencoba submit kembali jika request gagal.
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

      // Otomatis kumpulkan ketika waktu habis.
      if (remaining <= 0) {
        handleSubmitQuiz();
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [phase, quizDeadline, handleSubmitQuiz]);

  // ==========================================
  // NAVIGASI DAN KELUAR DARI KUIS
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
  // DATA TAMPILAN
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

  // Validasi skill.
  if (!skillData) {
    return <Navigate to="/katalog-skill" replace />;
  }

  // ==========================================
  // TAMPILAN UTAMA
  // ==========================================

  return (
    <div className="min-h-screen w-full bg-linear-41 from-white to-gray-300 font-sans text-[#1E2923]">
      <NavBar />

      <main className="mx-auto w-full px-6 md:px-12 pt-8 pb-12">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#214F3C] hover:text-[#C79D45] transition-colors cursor-pointer"
        >
          <ArrowLeft size={17} />
          {phase === "active" ? "Keluar dari kuis" : "Kembali ke roadmap"}
        </button>

        <section className="mt-8 mb-7">
          <p className="text-xs font-semibold tracking-wide text-[#B58B35]">
            {skillData.title} · {meta.stageLabel || "Kuis Evaluasi"}
            {phase === "after" ? " · Hasil kuis" : ""}
            {phase === "active" ? " · Kuis Evaluasi" : ""}
          </p>

          <h1 className="mt-2 text-2xl md:text-4xl font-bold leading-tight text-[#214F3C]">
            {meta.title || "Kuis Evaluasi"}
          </h1>

          <p className="mt-3 text-sm md:text-base text-[#6C7470]">
            {pageSubtitle}
          </p>
        </section>

        {phase === "before" && (
          <>
            {startError && (
              <p
                role="alert"
                className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {startError}
              </p>
            )}

            <BeforeQuiz
              meta={meta}
              passScore={passScore}
              totalSessionQuestions={totalSessionQuestions}
              durationMinutes={durationMinutes}
              isStarting={isStarting}
              onStart={handleStartQuiz}
              previousAttempts={
                attemptHistory.quizCode === resolvedQuizId
                  ? attemptHistory.attempts
                  : []
              }
              attemptsLoading={
                attemptHistory.quizCode !== resolvedQuizId ||
                attemptHistory.loading
              }
              attemptsError={
                attemptHistory.quizCode === resolvedQuizId
                  ? attemptHistory.error
                  : ""
              }
            />
          </>
        )}

        {phase === "active" && (
          <ActiveQuiz
            questions={questions}
            currentIdx={currentIdx}
            answers={answers}
            activeQuestion={activeQuestion}
            answeredCount={answeredCount}
            progressPercent={progressPercent}
            timeLeft={timeLeft}
            formatTime={formatTime}
            isSubmitting={isSubmitting}
            submitError={submitError}
            onSelectOption={handleSelectOption}
            onPrevious={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
            onNext={() =>
              setCurrentIdx((prev) => Math.min(questions.length - 1, prev + 1))
            }
            onGoToQuestion={setCurrentIdx}
            onSubmit={handleSubmitQuiz}
          />
        )}

        {phase === "after" && result && (
          <QuizResult
            result={result}
            passScore={passScore}
            weakMaterialResult={weakMaterialResult}
            showReview={showReview}
            setShowReview={setShowReview}
            showWeakMaterials={showWeakMaterials}
            setShowWeakMaterials={setShowWeakMaterials}
            studyAgainLabel={studyAgainLabel}
            onRetry={handleStartQuiz}
            onStudyAgain={handleStudyAgain}
            onReviewMaterial={handleReviewMaterial}
          />
        )}
      </main>

      {/* KONFIRMASI KELUAR DARI KUIS */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-[#214F3C]">
              Keluar dari kuis?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#6C7470]">
              Jawaban yang sudah kamu isi belum dikumpulkan. Apabila keluar
              sekarang, attempt ini tidak akan menghasilkan nilai.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="rounded-lg border border-[#DCE5DF] px-4 py-2.5 text-sm font-semibold text-[#214F3C] hover:bg-[#F5F8F6] cursor-pointer"
              >
                Lanjutkan kuis
              </button>

              <button
                type="button"
                onClick={handleConfirmExit}
                className="rounded-lg bg-[#C43C3C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#A92F2F] cursor-pointer"
              >
                Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuizScreen;
