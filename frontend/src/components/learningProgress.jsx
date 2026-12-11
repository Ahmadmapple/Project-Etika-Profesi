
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
        <span className="text-[13px] font-semibold text-[#214F3C]">
          {clamped}%
        </span>
      </div>
    </div>
  );
}

function LearningProgress({ skills, progressMap }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg md:text-xl font-bold text-[#1E2923]">
        Lanjutkan Belajar
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
        {skills.map((skill) => {
          const percent = progressMap[skill.id] ?? 0;

          return (
            <div
              key={skill.id}
              className="bg-white border border-gray-200 rounded-xl px-4 md:px-4.5 py-4 min-h-23.5 flex items-center gap-4 shadow-sm hover:border-[#214F3C]/50 hover:shadow-md transition-all"
            >
              <ProgressRing percent={percent} size={56} />

              <div className="min-w-0">
                <h3 className="text-sm md:text-base font-semibold text-[#1E2923] truncate">
                  {skill.title}
                </h3>

                <p className="text-xs text-[#6C7470] mt-1">
                  {percent > 0
                    ? "Lanjutkan materi Anda"
                    : skill.continueSubtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default LearningProgress;
