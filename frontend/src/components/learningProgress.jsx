function ProgressRing({ percent = 0, size = 56 }) {
  const clamped = Math.max(0, Math.min(100, percent));
  const degree = (clamped / 100) * 360;

  return (
    <div
      className="rounded-full flex items-center justify-center shrink-0"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: `conic-gradient(#216A4C ${degree}deg, #E4EAE6 ${degree}deg 360deg)`,
      }}
    >
      <div
        className="rounded-full bg-white flex items-center justify-center"
        style={{
          width: `${size - 11}px`,
          height: `${size - 11}px`,
        }}
      >
        <span className="text-[11px] sm:text-[13px] font-semibold text-[#214F3C]">
          {clamped}%
        </span>
      </div>
    </div>
  );
}

function LearningProgress({ skills = [], loading = false, isLoggedIn = true, onOpenSkill }) {
  return (
    <section className="space-y-2.5 sm:space-y-3">
      <h2 className="text-base sm:text-lg md:text-xl font-bold text-[#1E2923]">
        Lanjutkan Belajar
      </h2>

      {/* Belum login */}
      {!isLoggedIn ? (
        <div className="w-full min-h-20 sm:min-h-24 bg-white border border-gray-200 rounded-xl shadow-sm flex items-center justify-center px-4 sm:px-5 py-5 sm:py-6">
          <p className="text-xs sm:text-sm text-[#6C7470] text-center">
            <a href="/login" className="text-[#214F3C] font-semibold hover:underline">Masuk</a>
            {" "}terlebih dahulu untuk melihat progress belajarmu.
          </p>
        </div>
      ) : loading ? (
        <div
          className="w-full min-h-20 sm:min-h-24 bg-white border border-gray-200 rounded-xl shadow-sm flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-5 py-5 sm:py-6"
          aria-live="polite"
        >
          <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-[#E4EAE6] border-t-[#216A4C] rounded-full animate-spin" />

          <p className="text-xs sm:text-sm text-[#6C7470]">Memuat progress belajar...</p>
        </div>
      ) : skills.length === 0 ? (
        /* Belum ada progress */
        <div className="w-full min-h-20 sm:min-h-24 bg-white border border-gray-200 rounded-xl shadow-sm flex items-center justify-center px-4 sm:px-5 py-5 sm:py-6">
          <p className="text-xs sm:text-sm text-[#6C7470] text-center leading-relaxed">
            Kamu belum memiliki pembelajaran yang sedang berlangsung. Yuk, mulai
            belajar skill pilihanmu!
          </p>
        </div>
      ) : (
        /* Daftar skill yang sedang dipelajari */
        <div className="flex gap-3 sm:gap-4 md:gap-5 overflow-x-auto pb-2 sm:pb-3 snap-x snap-mandatory">
          {skills.map((skill) => (
            <button
              key={skill.id}
              type="button"
              onClick={() => onOpenSkill(skill.continueRoute)}
              className="shrink-0 w-[min(100%,320px)] sm:w-[min(100%,360px)] md:w-auto md:basis-[calc((100%-2.5rem)/3)] md:min-w-65 snap-start text-left bg-white border border-gray-200 rounded-xl px-3 py-3 sm:px-4 sm:py-4 min-h-20 sm:min-h-23.5 flex items-center gap-3 sm:gap-4 shadow-sm hover:border-[#214F3C]/50 hover:shadow-md transition-all cursor-pointer"
              title={`Lanjutkan ${skill.title}`}
            >
              <ProgressRing percent={skill.percent} size={48} className="sm:w-14 sm:h-14" />

              <div className="min-w-0 flex-1">
                <h3 className="text-xs sm:text-sm md:text-base font-semibold text-[#1E2923] truncate">
                  {skill.title}
                </h3>

                <p className="text-[10px] sm:text-xs text-[#6C7470] mt-0.5 sm:mt-1 truncate">
                  {skill.currentStage
                    ? `Lanjutkan: ${skill.currentStage.title}`
                    : "Seluruh tahap selesai"}
                </p>

                <p className="text-[9px] sm:text-[11px] text-[#8A928D] mt-0.5 sm:mt-1">
                  {skill.completedCount} dari {skill.totalStages} tahap selesai
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default LearningProgress;
