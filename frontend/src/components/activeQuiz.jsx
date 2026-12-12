import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
} from "lucide-react";

function ActiveQuiz({
  questions,
  currentIdx,
  answers,
  activeQuestion,
  answeredCount,
  progressPercent,
  timeLeft,
  formatTime,
  onSelectOption,
  onPrevious,
  onNext,
  onGoToQuestion,
  onSubmit,
}) {
  if (!activeQuestion) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,0.92fr)] gap-6 items-start">
      <section className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)] min-h-97.5">
        <div className="flex items-center justify-between gap-3 text-xs text-[#6C7470]">
          <span>
            Pertanyaan {currentIdx + 1} dari {questions.length}
          </span>

          <strong className="text-[#214F3C]">
            {answeredCount} terjawab
          </strong>
        </div>

        <div className="mt-3 w-full h-1.5 bg-[#E5ECE7] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#216A4C] rounded-full transition-all"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <h2 className="mt-7 text-lg md:text-2xl font-semibold text-[#1E2923] leading-snug">
          {activeQuestion.question}
        </h2>

        <div className="mt-6 space-y-3">
          {activeQuestion.options.map((option, idx) => {
            const selected = answers[activeQuestion.id] === idx;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectOption(activeQuestion.id, idx)}
                className={`w-full min-h-12 text-left px-3 py-3 rounded-lg border text-sm flex items-start gap-3 transition-colors cursor-pointer ${
                  selected
                    ? "border-[#216A4C] bg-[#ECF6F0] font-semibold text-[#214F3C] ring-1 ring-[#216A4C]"
                    : "border-[#DCE5DF] bg-white hover:border-[#8DB49E] text-[#1E2923]"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-md text-xs font-bold flex items-center justify-center shrink-0 ${
                    selected
                      ? "bg-[#216A4C] text-white"
                      : "bg-[#EEF5F0] text-[#214F3C]"
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>

                <span className="leading-relaxed pt-1">{option}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-[#EEF2F0]">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={onPrevious}
            className="px-4 py-2.5 rounded-lg border border-[#DCE5DF] text-xs sm:text-sm font-semibold text-[#214F3C] hover:bg-[#F5F8F6] disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            <ArrowLeft size={14} className="inline mr-1" />
            Sebelumnya
          </button>

          {currentIdx < questions.length - 1 ? (
            <button
              type="button"
              onClick={onNext}
              className="px-5 py-2.5 rounded-lg bg-[#C79D45] hover:bg-[#B28A37] text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
            >
              Selanjutnya
              <ArrowRight size={14} className="inline ml-1" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onSubmit}
              className="px-5 py-2.5 rounded-lg bg-[#C79D45] hover:bg-[#B28A37] text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
            >
              Selesai kuis
              <CheckCircle2 size={14} className="inline ml-1" />
            </button>
          )}
        </div>
      </section>

      <aside className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)] min-h-80">
        <p className="text-[11px] font-semibold tracking-widest text-[#B58B35]">
          NAVIGASI SOAL
        </p>

        <h2 className="mt-2 text-xl font-semibold text-[#1E2923]">
          Daftar pertanyaan
        </h2>

        <div className="mt-4 rounded-lg bg-[#F2F6F3] px-3 py-3 flex items-center justify-between text-sm">
          <span className="flex items-center gap-2 text-[#214F3C]">
            <Clock size={15} />
            Sisa waktu
          </span>

          <strong
            className={`tabular-nums ${
              timeLeft <= 60 ? "text-red-600" : "text-[#214F3C]"
            }`}
          >
            {formatTime(timeLeft)}
          </strong>
        </div>

        <div className="mt-4 grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
          {questions.map((item, idx) => {
            const isAnswered = typeof answers[item.id] === "number";
            const isCurrent = idx === currentIdx;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onGoToQuestion(idx)}
                className={`h-10 rounded-lg text-xs font-bold border transition cursor-pointer ${
                  isCurrent
                    ? "bg-[#214F3C] text-white border-[#214F3C]"
                    : isAnswered
                      ? "bg-[#E5F1E9] text-[#216A4C] border-[#B7D5C4]"
                      : "bg-white text-[#65766C] border-[#DCE5DF] hover:border-[#8DB49E]"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <div className="pt-4 mt-4 border-t border-[#EEF2F0] space-y-2 text-[11px] text-[#65766C]">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-[#214F3C]" />
            Soal aktif
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-[#E5F1E9] border border-[#B7D5C4]" />
            Sudah dijawab
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-white border border-[#DCE5DF]" />
            Belum dijawab
          </div>
        </div>

        <button
          type="button"
          onClick={onSubmit}
          className="mt-5 w-full py-3 px-4 rounded-lg bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] text-white text-sm font-semibold transition cursor-pointer"
        >
          Kumpulkan jawaban
        </button>
      </aside>
    </div>
  );
}

export default ActiveQuiz;