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
    continueSubtitle: "Lanjutkan materi anda",
    description:
      "Kuasai Microsoft Excel, pengolahan data, dan rumus untuk kebutuhan kerja.",
    image: skillExcel,
    route: "/roadmap/excel",
  },
  {
    id: "capcut",
    title: "Kuasai Capcut",
    continueSubtitle: "Lanjutkan materi anda",
    description:
      "Bangun komunikasi yang efektif dan percaya diri di tempat kerja.",
    image: skillCapcut,
    route: "/roadmap/capcut",
  },
  {
    id: "canva",
    title: "Pandai Desain Canva",
    continueSubtitle: "Mulai mempelajari skill anda",
    description:
      "Pelajari dasar desain grafis dan buat karya yang menarik.",
    image: skillCanva,
    route: "/roadmap/canva",
  },
];

// Progres per skill (0 = user baru / reset dari 0; > 0 = sudah ada progres)
const INITIAL_PROGRESS = {
  excel: 0,
  capcut: 0,
  canva: 0,
};

function ProgressRing({ percent = 0 }) {
  const clamped = Math.max(0, Math.min(100, percent));
  const degree = (clamped / 100) * 360;

  return (
    <div
      className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
      style={{
        background: `conic-gradient(#214F3C ${degree}deg, #D9E2DD ${degree}deg 360deg)`,
      }}
    >
      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
        <span className="text-[10px] font-bold text-[#214F3C]">{clamped}%</span>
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

      <main className="w-full mx-auto px-6 md:px-10 py-6 space-y-7">
        {/* Banner Hijau */}
        <section className="w-full rounded-md bg-linear-to-r from-[#2D6A4F] via-[#214F3C] to-[#1B4332] text-white px-7 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-xs">
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">
              Halo {userName},
            </h1>
            <p className="text-2xl md:text-3xl font-bold mt-1">
              Mari Bangun Skill Anda Hari Ini!
            </p>
          </div>

          <div className="md:text-right text-sm md:text-base text-white/90 font-medium leading-snug">
            <p>Tingkatkan kemampuan.</p>
            <p>Wujudkan masa depan.</p>
          </div>
        </section>

        {/* Bagian Lanjutkan Belajar */}
        <section className="space-y-3">
          <h2 className="text-base md:text-lg font-bold text-[#1E2923]">
            Lanjutkan Belajar
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SKILLS_DATA.map((skill) => {
              const percent = progressMap[skill.id] ?? 0;

              return (
                <div
                  key={skill.id}
                  onClick={() => handleOpenSkill(skill.route)}
                  className="bg-white border border-gray-200 rounded-md px-5 py-4 flex items-center gap-4 shadow-2xs hover:border-[#214F3C]/50 transition cursor-pointer"
                >
                  <ProgressRing percent={percent} />
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#1E2923] truncate">
                      {skill.title}
                    </h3>
                    <p className="text-xs text-[#6C7470] mt-0.5 truncate">
                      {percent > 0
                        ? `Progres belajar ${percent}%`
                        : skill.continueSubtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bagian Jelajahi Skill Siap Kerja */}
        <section className="space-y-3 pb-6">
          <h2 className="text-base md:text-lg font-bold text-[#1E2923]">
            Jelajahi Skill Siap Kerja
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SKILLS_DATA.map((skill) => (
              <div
                key={skill.id}
                onClick={() => handleOpenSkill(skill.route)}
                className="bg-white border border-gray-200 rounded-md overflow-hidden shadow-2xs hover:shadow-sm transition flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="w-full h-44 bg-gray-100 overflow-hidden">
                    <img
                      src={skill.image}
                      alt={skill.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
                    />
                  </div>

                  <div className="p-4">
                    <h3 className="text-sm font-bold text-[#1E2923]">
                      {skill.title}
                    </h3>
                    <p className="text-xs text-[#6C7470] mt-1 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenSkill(skill.route);
                    }}
                    className="w-full py-2 px-4 rounded-sm text-xs font-semibold text-white bg-linear-to-r from-[#C8A951] to-[#B3923B] hover:opacity-95 transition cursor-pointer"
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