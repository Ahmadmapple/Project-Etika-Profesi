import { ArrowRight } from "lucide-react";

function BeforeQuiz({
  meta,
  passScore,
  totalSessionQuestions,
  durationMinutes,
  isStarting,
  onStart,
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,0.92fr)] gap-6 items-start">
      <section className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)] min-h-82.5">
        <h2 className="text-xl font-semibold text-[#1E2923]">Sebelum mulai</h2>

        <p className="mt-4 text-sm leading-7 text-[#6C7470]">
          {meta.description ||
            "Kuis ini digunakan untuk menguji pemahamanmu terhadap materi pada tahapan sebelumnya. Pastikan kamu telah mempelajari seluruh materi sebelum memulai."}
        </p>

        <ul className="mt-5 space-y-3 text-sm text-[#26342D] leading-relaxed">
          <li className="flex items-start gap-3">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#216A4C] shrink-0" />
            <span>
              Kamu bisa berpindah soal dan mengubah jawaban sebelum dikumpulkan.
            </span>
          </li>

          <li className="flex items-start gap-3">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#216A4C] shrink-0" />
            <span>
              Jawaban akan dikumpulkan otomatis ketika waktu pengerjaan habis.
            </span>
          </li>

          <li className="flex items-start gap-3">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#216A4C] shrink-0" />
            <span>
              Nilai minimum untuk lulus adalah <strong>{passScore}/100</strong>.
              Kamu perlu mencapai nilai tersebut untuk membuka tahap berikutnya.
            </span>
          </li>
        </ul>
      </section>

      <aside className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)]">
        <p className="text-[11px] font-semibold tracking-widest text-[#B58B35]">
          INFORMASI KUIS
        </p>

        <h2 className="mt-2 text-xl font-semibold text-[#1E2923]">
          Ringkasan kuis
        </h2>

        <p className="mt-4 text-sm text-[#6C7470] leading-6">
          {meta.summaryText || `${totalSessionQuestions} soal pilihan ganda`}
        </p>

        <div className="mt-4 divide-y divide-[#E5EAE6] border-y border-[#E5EAE6] text-sm">
          <div className="py-3 flex items-center justify-between gap-3">
            <span className="text-[#6C7470]">Durasi</span>
            <strong className="text-[#214F3C]">{durationMinutes} menit</strong>
          </div>

          <div className="py-3 flex items-center justify-between gap-3">
            <span className="text-[#6C7470]">Nilai minimum</span>
            <strong className="text-[#214F3C]">{passScore} / 100</strong>
          </div>
        </div>

        <button
          type="button"
          onClick={onStart}
          disabled={isStarting}
          className="mt-5 w-full min-h-11 rounded-lg bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isStarting ? "Memulai..." : "Mulai kuis"}
          {!isStarting && <ArrowRight size={15} className="inline ml-1" />}
        </button>
      </aside>
    </div>
  );
}

export default BeforeQuiz;
