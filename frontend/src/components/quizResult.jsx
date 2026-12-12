import {
  ArrowRight,
  RotateCcw,
  ChevronDown,
  BookOpen,
} from "lucide-react";

function QuizResult({
  result,
  passScore,
  weakMaterialResult,
  showReview,
  setShowReview,
  showWeakMaterials,
  setShowWeakMaterials,
  studyAgainLabel,
  onRetry,
  onStudyAgain,
  onReviewMaterial,
}) {
  const resultItems = result?.reviewItems || [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,0.92fr)] gap-6 items-start">
      <section className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)]">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold ${
            result.passed
              ? "bg-[#DDF2E4] text-[#28714D]"
              : "bg-[#FFE1E1] text-[#C43C3C]"
          }`}
        >
          {result.passed ? "Lulus" : "Belum lulus"}
        </span>

        <h2 className="mt-4 text-xl md:text-2xl font-semibold text-[#1E2923]">
          {result.passed
            ? "Selamat, kamu berhasil!"
            : "Kamu bisa mencoba lagi"}
        </h2>

        <p className="mt-3 text-sm leading-6 text-[#6C7470]">
          {result.passed
            ? "Kamu sudah mencapai nilai minimum. Kamu dapat meninjau kembali jawaban dan materi untuk memperkuat pemahaman."
            : "Tinjau pembahasan jawaban yang kurang tepat atau pelajari kembali materi yang masih perlu kamu kuasai."}
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-lg border border-[#CAD9D0] text-[#216A4C] hover:bg-[#F5F8F6] text-sm font-semibold transition cursor-pointer"
          >
            <RotateCcw size={15} />
            Ulangi kuis
          </button>

          <button
            type="button"
            onClick={onStudyAgain}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-lg bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] text-white text-sm font-semibold shadow-sm transition cursor-pointer"
          >
            {studyAgainLabel}
            <ArrowRight size={15} />
          </button>
        </div>

        <div className="mt-5 pt-5 border-t border-[#E5EAE6] space-y-3">
          <div>
            <button
              type="button"
              onClick={() => setShowReview((prev) => !prev)}
              aria-expanded={showReview}
              className="w-full flex items-center justify-between gap-3 text-left py-1 text-sm font-semibold text-[#216A4C] hover:text-[#B58B35] transition"
            >
              <span className="flex items-center gap-2">
                <span>{showReview ? "▾" : "▸"}</span>
                Lihat jawaban ({resultItems.length} soal)
              </span>

              <ChevronDown
                size={17}
                className={`transition-transform ${
                  showReview ? "rotate-180" : ""
                }`}
              />
            </button>

            {showReview && (
              <div className="mt-4 space-y-4">
                {resultItems.map((item) => (
                  <div
                    key={`${item.questionId}-${item.number}`}
                    className="border-b border-[#E5EAE6] last:border-0 pb-4 last:pb-0 text-sm"
                  >
                    <div className="flex items-start gap-2">
                      <p className="font-medium text-[#26342D] leading-6 flex-1">
                        {item.number}. {item.question}
                      </p>

                      <span
                        className={`shrink-0 text-[10px] font-semibold ${
                          item.isCorrect
                            ? "text-[#28714D]"
                            : "text-[#C43C3C]"
                        }`}
                      >
                        {item.isCorrect ? "Benar" : "Salah"}
                      </span>
                    </div>

                    <p className="mt-2 text-[#7A8780] text-xs leading-5">
                      Jawabanmu:{" "}
                      {typeof item.selectedIndex === "number"
                        ? item.options[item.selectedIndex]
                        : "Tidak dijawab"}
                    </p>

                    <p className="mt-1 text-[#28714D] text-xs leading-5 font-medium">
                      Jawaban benar: {item.options[item.answerIndex]}
                    </p>

                    {item.explanation && (
                      <p className="mt-2 text-[#6C7470] text-xs leading-6">
                        {item.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#E5EAE6]">
            <button
              type="button"
              onClick={() => setShowWeakMaterials((prev) => !prev)}
              aria-expanded={showWeakMaterials}
              className="w-full flex items-center justify-between gap-3 text-left py-1 text-sm font-semibold text-[#216A4C] hover:text-[#B58B35] transition"
            >
              <span className="flex items-center gap-2">
                <BookOpen size={15} />
                Materi yang perlu dipelajari kembali

                {weakMaterialResult.materials.length > 0 && (
                  <span className="text-[10px] rounded-full px-2 py-0.5 bg-[#EEF5F0] text-[#216A4C]">
                    {weakMaterialResult.materials.length}
                  </span>
                )}
              </span>

              <ChevronDown
                size={17}
                className={`shrink-0 transition-transform ${
                  showWeakMaterials ? "rotate-180" : ""
                }`}
              />
            </button>

            {showWeakMaterials && (
              <div className="mt-4 space-y-3">
                {weakMaterialResult.materials.length > 0 ? (
                  weakMaterialResult.materials.map((item) => (
                    <div
                      key={item.stepId}
                      className="rounded-lg border border-[#E2EAE5] bg-[#FAFCFA] p-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold tracking-wide text-[#B58B35] uppercase">
                            Tahap {item.label}
                          </p>

                          <h3 className="mt-1 text-sm font-semibold text-[#26342D]">
                            {item.title}
                          </h3>

                          <p className="mt-1 text-xs text-[#6C7470]">
                            {item.wrongCount} jawaban kurang tepat
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onReviewMaterial(item.stepId)}
                          className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#216A4C] hover:text-[#B58B35] cursor-pointer"
                        >
                          Pelajari
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </div>
                  ))
                ) : weakMaterialResult.totalWrong === 0 ? (
                  <p className="text-xs leading-6 text-[#6C7470]">
                    Tidak ada materi yang perlu diulang. Semua jawabanmu
                    sudah benar.
                  </p>
                ) : (
                  <p className="text-xs leading-6 text-[#6C7470]">
                    Materi belum dapat ditentukan karena soal belum
                    dihubungkan dengan ID tahap pada roadmap. Tambahkan
                    relatedStepId pada data pertanyaan.
                  </p>
                )}

                {weakMaterialResult.unmappedCount > 0 &&
                  weakMaterialResult.materials.length > 0 && (
                    <p className="text-[11px] leading-5 text-[#8A948E]">
                      {weakMaterialResult.unmappedCount} soal belum memiliki
                      pemetaan materi.
                    </p>
                  )}
              </div>
            )}
          </div>
        </div>
      </section>

      <aside className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)]">
        <h2 className="text-xl font-semibold text-center text-[#1E2923]">
          Nilai kuis
        </h2>

        <div className="flex justify-center mt-6 mb-8">
          <div
            className="w-28 h-28 rounded-full p-2.25 flex items-center justify-center"
            style={{
              background: `conic-gradient(#C79D45 0deg ${
                Math.max(0, Math.min(100, result.scorePercent)) * 3.6
              }deg, #E5EAE6 ${
                Math.max(0, Math.min(100, result.scorePercent)) * 3.6
              }deg 360deg)`,
            }}
          >
            <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center">
              <span className="text-4xl font-bold leading-none text-[#214F3C] tabular-nums">
                {result.scorePercent}
              </span>

              <span className="text-xs text-[#6C7470] mt-1">/ 100</span>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E5EAE6] divide-y divide-[#E5EAE6] text-sm">
          <div className="py-3 flex items-center justify-between gap-3">
            <span className="text-[#6C7470]">Jawaban benar</span>
            <strong className="text-[#214F3C]">
              {result.correctCount} dari {result.totalQuestions}
            </strong>
          </div>

          <div className="py-3 flex items-center justify-between gap-3">
            <span className="text-[#6C7470]">Nilai minimum</span>
            <strong className="text-[#214F3C]">{passScore} / 100</strong>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default QuizResult;