import { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import NavBar from "../components/navbar";
import BeforeQuiz from "../components/beforeQuiz";
import ActiveQuiz from "../components/activeQuiz";
import QuizResult from "../components/quizResult";

import { ROADMAP_BY_SKILL } from "../data/roadmapData";
import { buildQuizSession, getQuizMeta } from "../data/quizData";

// ==========================================
// HELPER: MATERI YANG PERLU DIPELAJARI ULANG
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

      // Abaikan tahap kuis dan project akhir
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

  // Mengikuti urutan tahap pada roadmap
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

  // State tampilan
  const [phase, setPhase] = useState("before");
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // State pengerjaan kuis
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(durationSeconds);

  // State hasil kuis
  const [result, setResult] = useState(null);
  const [showReview, setShowReview] = useState(false);
  const [showWeakMaterials, setShowWeakMaterials] = useState(false);

  // Mencegah submit lebih dari satu kali
  const hasSubmittedRef = useRef(false);

  // ==========================================
  // MEMULAI KUIS
  // ==========================================

  const handleStartQuiz = () => {
    const sessionQuestions = buildQuizSession(
      resolvedQuizId,
      totalSessionQuestions,
    );

    if (!sessionQuestions.length) return;

    setQuestions(sessionQuestions);
    setCurrentIdx(0);
    setAnswers({});
    setTimeLeft(durationSeconds);

    setShowReview(false);
    setShowWeakMaterials(false);

    hasSubmittedRef.current = false;
    setPhase("active");
  };

  // ==========================================
  // MEMILIH JAWABAN
  // ==========================================

  const handleSelectOption = (questionId, optionIdx) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  // ==========================================
  // MENGUMPULKAN KUIS
  // ==========================================

  const handleSubmitQuiz = useCallback(() => {
    if (hasSubmittedRef.current || !questions.length) return;

    hasSubmittedRef.current = true;

    let correctCount = 0;

    const reviewItems = questions.map((item, idx) => {
      const selectedIndex =
        typeof answers[item.id] === "number" ? answers[item.id] : null;

      const isCorrect = selectedIndex === item.answerIndex;

      if (isCorrect) correctCount++;

      return {
        number: idx + 1,
        questionId: item.id,
        question: item.question,
        options: item.options,
        selectedIndex,
        answerIndex: item.answerIndex,
        isCorrect,
        explanation: item.explanation,
        relatedStepId: item.relatedStepId || null,
        relatedStepIds: item.relatedStepIds || [],
      };
    });

    const total = questions.length;
    const scorePercent = Math.round((correctCount / total) * 100);
    const passed = scorePercent >= passScore;

    const payload = {
      quizId: resolvedQuizId,
      correctCount,
      totalQuestions: total,
      scorePercent,
      passed,
      bestScore: Math.max(result?.bestScore || 0, scorePercent),
      reviewItems,
    };

    setResult(payload);
    setShowReview(false);
    setShowWeakMaterials(false);
    setPhase("after");
  }, [questions, answers, passScore, resolvedQuizId, result?.bestScore]);

  // ==========================================
  // TIMER
  // ==========================================

  useEffect(() => {
    if (phase !== "active") return;

    const timerId = window.setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [phase]);

  // Otomatis submit ketika waktu habis
  useEffect(() => {
    if (phase === "active" && timeLeft <= 0) {
      handleSubmitQuiz();
    }
  }, [phase, timeLeft, handleSubmitQuiz]);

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

  // Validasi skill setelah semua hooks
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
          <BeforeQuiz
            meta={meta}
            passScore={passScore}
            totalSessionQuestions={totalSessionQuestions}
            durationMinutes={durationMinutes}
            onStart={handleStartQuiz}
          />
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
              Jawaban yang sudah kamu isi belum dikumpulkan dan tidak akan
              disimpan. Apabila keluar sekarang, seluruh progres pengerjaan kuis
              ini akan dihapus.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="rounded-lg border border-[#DCE5DF] px-4 py-2.5 text-sm font-semibold text-[#214F3C] hover:bg-[#F5F8F6]"
              >
                Lanjutkan kuis
              </button>

              <button
                type="button"
                onClick={handleConfirmExit}
                className="rounded-lg bg-[#C43C3C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#A92F2F]"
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
