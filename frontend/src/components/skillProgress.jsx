
import { useState } from "react";
import { ChevronDown } from "lucide-react";

function SkillProgress({ skills }) {
  const [openSkills, setOpenSkills] = useState({
    capcut: true,
  });

  // Total materi yang telah diselesaikan
  const totalCompleted = skills.reduce(
    (total, skill) => total + skill.completed,
    0,
  );

  // Membuka atau menutup accordion
  const toggleSkill = (id) => {
    setOpenSkills((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section>
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-2xl font-semibold text-[#285A46]">
            Keterampilan
          </h2>

          <p className="text-sm text-[#6C7470] mt-1">
            Pilih skill untuk melihat materi yang sudah kamu selesaikan.
          </p>
        </div>

        <span className="shrink-0 bg-[#EEF5F0] border border-[#D4E2D8] text-[#214F3C] text-xs font-medium px-3 py-2 rounded-full">
          {totalCompleted} materi selesai
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {skills.map((skill) => {
          const Icon = skill.icon;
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
                className="w-full flex items-center justify-between px-5 py-3.5 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-18 h-12 rounded-lg flex items-center justify-center shrink-0 ${skill.iconBg}`}
                  >
                    <Icon size={27} className={skill.iconColor} />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-[#285A46]">
                      {skill.name}
                    </h3>

                    <p className="text-xs text-[#6C7470] mt-0.5">
                      {skill.completed} dari {skill.total} materi selesai
                    </p>
                  </div>
                </div>

                <ChevronDown
                  size={16}
                  className={`text-[#285A46] transition-transform duration-200 shrink-0 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-3">
                  <div className="border-t border-[#E5EAE6]">
                    {skill.lessons.map((lesson, index) => (
                      <div
                        key={index}
                        className="min-h-10.75 flex items-center gap-3 border-b border-[#E5EAE6] last:border-b-0 py-2"
                      >
                        <span className="shrink-0 bg-[#EEF5F0] text-[#285A46] text-[10px] font-semibold px-2 py-1 rounded">
                          Tahap{" "}
                          {skill.stages?.[index] ??
                            String(index).padStart(2, "0")}
                        </span>

                        <p className="text-sm text-[#26342D]">{lesson}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SkillProgress;
