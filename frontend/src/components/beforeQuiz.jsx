import { ArrowRight } from "lucide-react";

// ==========================================
// HELPER
// ==========================================

const formatAttemptDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatScore = (value) =>
  Number(value ?? 0).toLocaleString("id-ID", {
    maximumFractionDigits: 2,
  });

// ==========================================
// BEFORE QUIZ
// ==========================================

function BeforeQuiz({
  meta,
  passScore,
  totalSessionQuestions,
  durationMinutes,
  isStarting,
  onStart,
  previousAttempts = [],
  attemptsLoading = false,
  attemptsError = "",
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,0.92fr)] gap-6 items-start">
      {/* PENJELASAN KUIS */}
      <section className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)] min-h-82.5">
        <h2 className="text-xl font-semibold text-[#1E2923]">
          Sebelum mulai
        </h2>

        <p className="mt-4 text-sm leading-7 text-[#6C7470]">
          {meta.description ||
            "Kuis ini digunakan untuk menguji pemahamanmu terhadap materi pada tahapan sebelumnya. Pastikan kamu telah mempelajari seluruh materi sebelum memulai."}
        </p>

        <ul className="mt-5 space-y-3 text-sm text-[#26342D] leading-relaxed">
          <li className="flex items-start gap-3">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#216A4C] shrink-0" />
            <span>
              Kamu bisa berpindah soal dan mengubah jawaban sebelum
              dikumpulkan.
            </span>
          </li>

          <li className="flex items-start gap-3">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#216A4C] shrink-0" />
            <span>
              Jawaban akan dikumpulkan otomatis ketika waktu pengerjaan
              habis.
            </span>
          </li>

          <li className="flex items-start gap-3">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#216A4C] shrink-0" />
            <span>
              Nilai minimum untuk lulus adalah{" "}
              <strong>{passScore}/100</strong>. Kamu perlu mencapai nilai
              tersebut untuk membuka tahap berikutnya.
            </span>
          </li>
        </ul>
      </section>

      {/* INFORMASI KUIS */}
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
            <strong className="text-[#214F3C]">
              {durationMinutes} menit
            </strong>
          </div>

          <div className="py-3 flex items-center justify-between gap-3">
            <span className="text-[#6C7470]">Nilai minimum</span>
            <strong className="text-[#214F3C]">
              {passScore} / 100
            </strong>
          </div>
        </div>

        <button
          type="button"
          onClick={onStart}
          disabled={isStarting}
          className="mt-5 w-full min-h-11 rounded-lg bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isStarting ? "Memulai..." : "Mulai kuis"}
          {!isStarting && (
            <ArrowRight size={15} className="inline ml-1" />
          )}
        </button>
      </aside>

      {/* RIWAYAT PERCOBAAN */}
      <section className="lg:col-span-2 rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-xl font-semibold text-[#1E2923]">
              Riwayat Percobaan
            </h2>

            <p className="text-sm text-[#6C7470] mt-1">
              Hasil dari percobaan kuis yang pernah kamu kerjakan.
            </p>
          </div>

          {!attemptsLoading && !attemptsError && (
            <span className="shrink-0 bg-[#EEF5F0] border border-[#D4E2D8] text-[#214F3C] text-xs font-medium px-3 py-2 rounded-full">
              {previousAttempts.length} percobaan
            </span>
          )}
        </div>

        {/* LOADING */}
        {attemptsLoading ? (
          <div
            className="min-h-24 flex items-center justify-center gap-3"
            aria-live="polite"
          >
            <div className="w-5 h-5 border-2 border-[#E4EAE6] border-t-[#216A4C] rounded-full animate-spin" />

            <p className="text-sm text-[#6C7470]">
              Memuat riwayat percobaan...
            </p>
          </div>
        ) : attemptsError ? (
          /* ERROR */
          <div className="min-h-20 flex items-center justify-center">
            <p className="text-sm text-[#6C7470] text-center">
              {attemptsError}
            </p>
          </div>
        ) : previousAttempts.length === 0 ? (
          /* BELUM ADA RIWAYAT */
          <div className="min-h-24 bg-[#F8FAF8] rounded-lg border border-[#E8EEE9] flex items-center justify-center px-5 py-6">
            <p className="text-sm text-[#6C7470] text-center">
              Belum ada riwayat percobaan. Hasil kuis akan muncul di sini
              setelah kamu menyelesaikannya.
            </p>
          </div>
        ) : (
          /* TABEL RIWAYAT */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-sm text-left">
              <thead>
                <tr className="border-b border-[#E5EAE6] text-[#6C7470]">
                  <th className="py-3 pr-4 font-semibold">
                    Percobaan
                  </th>

                  <th className="py-3 px-4 font-semibold">
                    Tanggal
                  </th>

                  <th className="py-3 px-4 font-semibold">
                    Jawaban benar
                  </th>

                  <th className="py-3 px-4 font-semibold">
                    Nilai
                  </th>

                  <th className="py-3 pl-4 font-semibold">
                    Hasil
                  </th>
                </tr>
              </thead>

              <tbody>
                {previousAttempts.map((attempt) => (
                  <tr
                    key={attempt.id}
                    className="border-b border-[#E5EAE6] last:border-b-0"
                  >
                    <td className="py-4 pr-4 font-semibold text-[#214F3C]">
                      Percobaan {attempt.attempt_number}
                    </td>

                    <td className="py-4 px-4 text-[#6C7470]">
                      {formatAttemptDate(attempt.completed_at)}
                    </td>

                    <td className="py-4 px-4 text-[#26342D]">
                      {attempt.total_correct}/{attempt.total_questions}
                    </td>

                    <td className="py-4 px-4 font-bold text-[#214F3C]">
                      {formatScore(attempt.score)} /{" "}
                      {formatScore(attempt.max_score)}
                    </td>

                    <td className="py-4 pl-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          attempt.is_passed
                            ? "bg-[#DDF5E5] text-[#237A46]"
                            : "bg-[#FCE8E8] text-[#B33A3A]"
                        }`}
                      >
                        {attempt.is_passed ? "Lulus" : "Belum lulus"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default BeforeQuiz;