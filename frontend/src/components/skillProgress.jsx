import { useState } from "react";
import { ChevronDown } from "lucide-react";

function SkillProgress({ skills = [], loading = false, error = "" }) {
  const [openSkills, setOpenSkills] = useState({});

  const totalCompleted = skills.reduce(
    (total, skill) => total + skill.completed,
    0,
  );

  const toggleSkill = (id) => {
    setOpenSkills((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#285A46]">
            Keterampilan
          </h2>

          <p className="text-xs sm:text-sm text-[#6C7470] mt-0.5 sm:mt-1">
            Lihat perkembangan dan materi yang sudah kamu selesaikan.
          </p>
        </div>

        {!loading && !error && skills.length > 0 && (
          <span className="shrink-0 w-fit bg-[#EEF5F0] border border-[#D4E2D8] text-[#214F3C] text-[10px] sm:text-xs font-medium px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full">
            {totalCompleted} tahap selesai
          </span>
        )}
      </div>

      {/* LOADING */}
      {loading ? (
        <div
          className="w-full min-h-24 sm:min-h-28 bg-white rounded-xl border border-[#E4E8E5] shadow-sm flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-5 py-5 sm:py-6"
          aria-live="polite"
        >
          <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-[#E4EAE6] border-t-[#216A4C] rounded-full animate-spin" />

          <p className="text-xs sm:text-sm text-[#6C7470]">
            Memuat perkembangan belajar...
          </p>
        </div>
      ) : error ? (
        /* ERROR */
        <div className="w-full min-h-24 sm:min-h-28 bg-white rounded-xl border border-[#E4E8E5] shadow-sm flex items-center justify-center px-4 sm:px-5 py-5 sm:py-6">
          <p className="text-xs sm:text-sm text-[#6C7470] text-center">{error}</p>
        </div>
      ) : skills.length === 0 ? (
        /* BELUM ADA SKILL */
        <div className="w-full min-h-24 sm:min-h-28 bg-white rounded-xl border border-[#E4E8E5] shadow-sm flex items-center justify-center px-4 sm:px-5 py-5 sm:py-6">
          <p className="text-xs sm:text-sm text-[#6C7470] text-center leading-relaxed">
            Kamu belum memulai pembelajaran skill apa pun. Mulai perjalanan
            belajarmu dan perkembanganmu akan muncul di sini!
          </p>
        </div>
      ) : (
        /* DAFTAR SKILL */
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {skills.map((skill) => {
            const isOpen = !!openSkills[skill.id];

            return (
              <div
                key={skill.id}
                className="bg-white rounded-xl border border-[#E4E8E5] shadow-[0_5px_15px_rgba(0,0,0,0.07)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleSkill(skill.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-4 text-left hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm sm:text-base font-semibold text-[#285A46]">
                      {skill.name}
                    </h3>

                    <p className="text-[10px] sm:text-xs text-[#6C7470] mt-0.5 sm:mt-1">
                      {skill.completed} dari {skill.total} tahap selesai
                    </p>

                    {/* PROGRESS BAR */}
                    <div
                      className="w-full max-w-xs sm:max-w-md h-1.5 sm:h-2 bg-[#E8EEE9] rounded-full mt-2 sm:mt-3 overflow-hidden"
                      role="progressbar"
                      aria-valuenow={skill.percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full bg-[#216A4C] rounded-full transition-all duration-300"
                        style={{ width: `${skill.percent}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    {/* PERSENTASE */}
                    <span className="text-sm sm:text-base font-bold text-[#214F3C]">
                      {skill.percent}%
                    </span>

                    <ChevronDown
                      size={16}
                      className={`sm:w-[18px] sm:h-[18px] text-[#285A46] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* ACCORDION */}
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-3 sm:pb-4">
                    <div className="border-t border-[#E5EAE6] pt-2">
                      {skill.lessons.filter((lesson) => lesson.completed)
                        .length > 0 ? (
                        skill.lessons
                          .filter((lesson) => lesson.completed)
                          .map((lesson) => {
                            const stageNumber = lesson.id.split("-").pop();

                            return (
                              <div
                                key={lesson.id}
                                className="min-h-9 sm:min-h-11 flex flex-wrap items-center gap-2 sm:gap-3 border-b border-[#E5EAE6] last:border-b-0 py-1.5 sm:py-2"
                              >
                                <span className="shrink-0 bg-[#EEF5F0] text-[#285A46] text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 sm:px-2 sm:py-1 rounded">
                                  {lesson.type === "Kuis"
                                    ? "Kuis"
                                    : lesson.type === "Project akhir"
                                      ? "Project"
                                      : `Tahap ${stageNumber}`}
                                </span>

                                <p className="text-xs sm:text-sm text-[#26342D] flex-1 min-w-0">
                                  {lesson.title}
                                </p>

                                <span className="shrink-0 text-[10px] sm:text-[11px] font-medium text-[#216A4C]">
                                  ✓ Selesai
                                </span>
                              </div>
                            );
                          })
                      ) : (
                        <p className="text-xs sm:text-sm text-[#8A928D] py-2 sm:py-3">
                          Belum ada tahap yang berhasil diselesaikan.
                        </p>
                      )}
                    </div>

                    {skill.percent === 100 && (
                      <p className="text-[10px] sm:text-xs font-medium text-[#216A4C] mt-2 sm:mt-3">
                        ✓ Seluruh tahap berhasil diselesaikan!
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default SkillProgress;
