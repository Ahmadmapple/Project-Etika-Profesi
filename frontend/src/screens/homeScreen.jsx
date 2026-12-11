import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/navbar";
import skillExcel from "../assets/skillExcel.png";
import skillCapcut from "../assets/skillCapcut.png";
import skillCanva from "../assets/skillCanva.png";

const SKILLS_DATA = [
  {
    id: "excel",
    title: "Mahir Microsoft Excel",
    continueSubtitle: "Lanjutkan materi Anda",
    description:
      "Kuasai Microsoft Excel, pengolahan data, dan rumus untuk kebutuhan kerja.",
    image: skillExcel,
    route: "/roadmap/excel",
  },
  {
    id: "capcut",
    title: "Kuasai Capcut",
    continueSubtitle: "Lanjutkan materi Anda",
    description:
      "Bangun komunikasi yang efektif dan percaya diri di tempat kerja.",
    image: skillCapcut,
    route: "/roadmap/capcut",
  },
  {
    id: "canva",
    title: "Pandai Desain Canva",
    continueSubtitle: "Mulai perjalanan belajar Anda",
    description: "Pelajari dasar desain grafis dan buat karya yang menarik.",
    image: skillCanva,
    route: "/roadmap/canva",
  },
];

// Progress setiap skill
const INITIAL_PROGRESS = {
  excel: 0,
  capcut: 0,
  canva: 0,
};

// Progress Ring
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

function HomeScreen() {
  const navigate = useNavigate();

  const [userName] = useState("Mutiara");
  const [progressMap] = useState(INITIAL_PROGRESS);

  const handleOpenSkill = (route) => {
    navigate(route);
  };

  return (
    <div className="w-full min-h-screen bg-linear-41 from-white to-gray-300 font-sans text-[#1E2923]">
      <NavBar />

      <main className="w-full mx-auto px-6 md:px-16 pt-5 pb-8 space-y-5">
        {/* BANNER HIJAU */}
        <section className="w-full min-h-45 rounded-2xl border border-[#A99A71]/70 bg-linear-to-r from-[#15563C] via-[#216B4C] to-[#2D7956] text-white px-7 md:px-8 py-7 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_370px] gap-6 items-center">
          {/* Greeting */}
          <div>
            <p className="text-lg md:text-xl font-normal">Halo {userName},</p>

            <h1 className="mt-1 text-2xl md:text-[30px] font-semibold leading-tight">
              Mari Bangun Skill Anda Hari Ini!
            </h1>
          </div>

          {/* Banner Slogan */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold text-[#F4D45F]">
              LANGKAH KECIL, MASA DEPAN BESAR
            </p>

            <div className="text-lg md:text-[23px] font-medium leading-snug">
              <p>Tingkatkan kemampuan.</p>
              <p>Wujudkan masa depan.</p>
            </div>
          </div>
        </section>

        {/* LANJUTKAN BELAJAR */}
        <section className="space-y-3">
          <h2 className="text-lg md:text-xl font-bold text-[#1E2923]">
            Lanjutkan Belajar
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {SKILLS_DATA.map((skill) => {
              const percent = progressMap[skill.id] ?? 0;

              return (
                <div
                  key={skill.id}
                  onClick={() => handleOpenSkill(skill.route)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOpenSkill(skill.route);
                    }
                  }}
                  className="bg-white border border-gray-200 rounded-xl px-4 md:px-4.5 py-4 min-h-23.5 flex items-center gap-4 shadow-sm hover:border-[#214F3C]/50 hover:shadow-md transition-all cursor-pointer"
                >
                  {/* Progress Ring */}
                  <ProgressRing percent={percent} size={56} />

                  {/* Skill Information */}
                  <div className="min-w-0">
                    <h3 className="text-sm md:text-base font-semibold text-[#1E2923] truncate">
                      {skill.title}
                    </h3>

                    <p className="text-xs text-[#6C7470] mt-1">
                      {percent > 0
                        ? `Lanjutkan materi Anda`
                        : skill.continueSubtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* JELAJAHI SKILL SIAP KERJA */}
        <section className="space-y-3 pb-1">
          <h2 className="text-lg md:text-xl font-bold text-[#1E2923]">
            Jelajahi Skill Siap Kerja
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {SKILLS_DATA.map((skill) => (
              <div
                key={skill.id}
                onClick={() => handleOpenSkill(skill.route)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenSkill(skill.route);
                  }
                }}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col group"
              >
                {/* Skill Image */}
                <div className="w-full h-45 bg-gray-100 overflow-hidden">
                  <img
                    src={skill.image}
                    alt={skill.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>

                {/* Skill Information */}
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-base font-semibold text-[#1E2923]">
                    {skill.title}
                  </h3>

                  <p className="text-xs text-[#6C7470] mt-1.5 leading-relaxed">
                    {skill.description}
                  </p>

                  {/* Start Learning Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenSkill(skill.route);
                    }}
                    className="w-full mt-3 h-7.5 rounded-md text-xs font-semibold text-white bg-linear-to-r from-[#C8A951] to-[#B3923B] hover:from-[#B3923B] hover:to-[#A27F30] transition-all cursor-pointer"
                  >
                    Mulai Belajar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default HomeScreen;
