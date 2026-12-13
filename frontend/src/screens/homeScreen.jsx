import { useNavigate } from "react-router-dom";

import NavBar from "../components/navbar";
import skillExcel from "../assets/skillExcel.png";
import skillCapcut from "../assets/skillCapcut.png";
import skillCanva from "../assets/skillCanva.png";

import { useAuthUser } from "../hooks/useAuthUser";
import { useUserProgress } from "../hooks/useUserProgress";
import LearningProgress from "../components/learningProgress";

const SKILLS_DATA = [
  {
    id: "excel",
    title: "Mahir Microsoft Excel",
    description:
      "Kuasai Microsoft Excel, pengolahan data, dan rumus untuk kebutuhan kerja.",
    image: skillExcel,
    route: "/roadmap/excel",
  },
  {
    id: "capcut",
    title: "Kuasai CapCut",
    description:
      "Bangun komunikasi yang efektif dan percaya diri di tempat kerja.",
    image: skillCapcut,
    route: "/roadmap/capcut",
  },
  {
    id: "canva",
    title: "Pandai Desain Canva",
    description: "Pelajari dasar desain grafis dan buat karya yang menarik.",
    image: skillCanva,
    route: "/roadmap/canva",
  },
];

function HomeScreen() {
  const navigate = useNavigate();
  const { user, fullName, loading } = useAuthUser();
  const { learningSkills, loading: progressLoading } = useUserProgress(
    user?.id,
    loading,
  );

  const handleOpenSkill = (route) => navigate(route);

  return (
    <div className="w-full min-h-screen bg-linear-41 from-white to-gray-300 font-sans text-[#1E2923]">
      <NavBar />

      <main className="w-full max-w-350 mx-auto px-6 md:px-16 pt-5 pb-8 space-y-5">
        {/* BANNER HIJAU */}
        <section className="w-full min-h-45 lg:min-h-52 rounded-2xl border border-[#A99A71]/70 bg-linear-to-r from-[#15563C] via-[#216B4C] to-[#2D7956] text-white px-7 md:px-8 lg:px-10 py-7 lg:py-9 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_370px] lg:grid-cols-[minmax(0,1fr)_430px] gap-6 items-center">
          <div>
            {!loading && user && (
              <p className="text-lg md:text-xl lg:text-2xl font-normal">
                Halo {fullName},
              </p>
            )}

            <h1 className="mt-1 text-2xl md:text-[30px] lg:text-4xl xl:text-[42px] font-semibold leading-tight">
              Mari Bangun Skill Anda Hari Ini!
            </h1>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-xs lg:text-sm font-semibold text-[#F4D45F]">
              LANGKAH KECIL, MASA DEPAN BESAR
            </p>

            <div className="text-lg md:text-[23px] lg:text-[27px] xl:text-[32px] font-medium leading-snug">
              <p>Tingkatkan kemampuan.</p>
              <p>Wujudkan masa depan.</p>
            </div>
          </div>
        </section>

        {/* LANJUTKAN BELAJAR */}
        <LearningProgress
          skills={learningSkills}
          loading={progressLoading}
          isLoggedIn={!!user}
          onOpenSkill={handleOpenSkill}
        />

        {/* JELAJAHI SKILL SIAP KERJA */}
        <section className="space-y-3 pb-1">
          <h2 className="text-lg md:text-xl lg:text-2xl font-bold text-[#1E2923]">
            Jelajahi Skill Siap Kerja
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 lg:gap-7 items-stretch">
            {SKILLS_DATA.map((skill) => (
              <div
                key={skill.id}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col h-full group"
              >
                <div className="w-full h-45 lg:h-50 xl:h-56 shrink-0 bg-gray-100 overflow-hidden">
                  <img
                    src={skill.image}
                    alt={skill.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-base lg:text-lg xl:text-xl font-semibold text-[#1E2923]">
                    {skill.title}
                  </h3>

                  <p className="text-xs lg:text-sm text-[#6C7470] mt-1.5 leading-relaxed">
                    {skill.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleOpenSkill(skill.route)}
                    className="w-full mt-auto pt-3 hover:cursor-pointer"
                  >
                    <span className="w-full h-7.5 lg:h-9 rounded-md flex items-center justify-center text-xs lg:text-sm font-semibold text-white bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] transition-all">
                      Mulai Belajar
                    </span>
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
