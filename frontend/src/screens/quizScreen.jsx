import { Navigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import NavBar from "../components/navbar";
import BeforeQuiz from "../components/beforeQuiz";
import ActiveQuiz from "../components/activeQuiz";
import QuizResult from "../components/quizResult";

import { useQuiz } from "../hooks/useQuiz";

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
// TAMPILAN KUIS
// ==========================================

function QuizContent({ skillId, resolvedQuizId }) {
  const {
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
    resolvedQuizId: quizCode,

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
  } = useQuiz(skillId, resolvedQuizId);

  // Validasi skill.
  if (!skillData) {
    return <Navigate to="/katalog-skill" replace />;
  }

  return (
    <div className="min-h-screen w-full bg-linear-41 from-white to-gray-300 font-sans text-[#1E2923]">
      <NavBar />

      <main className="mx-auto w-full max-w-350 px-6 md:px-12 pt-8 pb-12">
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

          <h1 className="mt-2 text-2xl md:text-4xl lg:text-[40px] font-bold leading-tight text-[#214F3C]">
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
                attemptHistory.quizCode === quizCode
                  ? attemptHistory.attempts
                  : []
              }
              attemptsLoading={
                attemptHistory.quizCode !== quizCode || attemptHistory.loading
              }
              attemptsError={
                attemptHistory.quizCode === quizCode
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
              setCurrentIdx((prev) =>
                Math.min(questions.length - 1, prev + 1),
              )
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
