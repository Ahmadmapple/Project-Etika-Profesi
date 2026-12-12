import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import NavBar from "../components/navbar";
import skillExcel from "../assets/skillExcel.png";
import skillCapcut from "../assets/skillCapcut.png";
import skillCanva from "../assets/skillCanva.png";

import { useAuthUser } from "../hooks/useAuthUser";
import { supabase } from "../lib/supabase";
import { ROADMAP_BY_SKILL } from "../data/roadmapData";
import LearningProgress from "../components/learningProgress";

const SKILLS_DATA = [
  {
    id: "excel",
    title: "Mahir Microsoft Excel",
    continueSubtitle: "Mulai perjalanan belajar Anda",
    description:
      "Kuasai Microsoft Excel, pengolahan data, dan rumus untuk kebutuhan kerja.",
    image: skillExcel,
    route: "/roadmap/excel",
  },
  {
    id: "capcut",
    title: "Kuasai CapCut",
    continueSubtitle: "Mulai perjalanan belajar Anda",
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

function HomeScreen() {
  const navigate = useNavigate();
  const { user, fullName, loading } = useAuthUser();

  const [progressData, setProgressData] = useState(null);

  // Ambil progress materi dan kuis milik pengguna.
  useEffect(() => {
    if (loading || !user?.id) return;

    let isCancelled = false;

    const loadProgress = async () => {
      try {
        const [stageResult, quizResult] = await Promise.all([
          supabase
            .from("user_stage_progress")
            .select("skill_slug, stage_code, status")
            .eq("user_id", user.id),

          supabase
            .from("quiz_attempts")
            .select("quiz_code, is_passed, status")
            .eq("user_id", user.id),
        ]);

        if (isCancelled) return;

        if (stageResult.error) {
          throw stageResult.error;
        }

        if (quizResult.error) {
          throw quizResult.error;
        }

        setProgressData({
          userId: user.id,
          stageRows: stageResult.data ?? [],
          quizRows: quizResult.data ?? [],
        });
      } catch (error) {
        console.error("Gagal mengambil progress belajar:", error);

        if (!isCancelled) {
          setProgressData({
            userId: user.id,
            stageRows: [],
            quizRows: [],
          });
        }
      }
    };

    loadProgress();

    return () => {
      isCancelled = true;
    };
  }, [loading, user?.id]);

  // Hitung progress setiap skill berdasarkan tahap yang sudah selesai.
  const learningSkills = useMemo(() => {
    if (!progressData || progressData.userId !== user?.id) {
      return [];
    }

    const completedStageKeys = new Set(
      progressData.stageRows
        .filter((row) => row.status === "completed")
        .map((row) => `${row.skill_slug}:${row.stage_code}`),
    );

    const passedQuizCodes = new Set(
      progressData.quizRows
        .filter((row) => row.status === "completed" && row.is_passed === true)
        .map((row) => row.quiz_code),
    );

    return SKILLS_DATA.flatMap((skill) => {
      const steps = ROADMAP_BY_SKILL[skill.id]?.steps ?? [];

      if (steps.length === 0) return [];

      const isStepCompleted = (step) => {
        if (step.isQuiz) {
          return passedQuizCodes.has(step.id);
        }

        return completedStageKeys.has(`${skill.id}:${step.id}`);
      };

      const completedCount = steps.filter(isStepCompleted).length;

      // Kartu baru muncul setelah minimal satu tahap selesai.
      if (completedCount === 0) return [];

      const currentStage = steps.find((step) => !isStepCompleted(step));

      const percent = Math.round((completedCount / steps.length) * 100);

      // Tentukan halaman tujuan berdasarkan tahap berikutnya.
      let continueRoute = skill.route;

      if (currentStage) {
        if (currentStage.isFinal) {
          // Jika tahap berikutnya adalah project akhir.
          continueRoute = `/project/${skill.id}`;
        } else if (currentStage.isQuiz) {
          // Jika tahap berikutnya adalah kuis.
          continueRoute = `/roadmap/${skill.id}/quiz/${currentStage.id}`;
        } else {
          // Jika tahap berikutnya adalah materi.
          continueRoute = `/roadmap/${skill.id}/${currentStage.id}`;
        }
      }

      return [
        {
          ...skill,
          percent,
          completedCount,
          totalStages: steps.length,
          currentStage,
          continueRoute,
        },
      ];
    });
  }, [progressData, user?.id]);

  const handleOpenSkill = (route) => {
    navigate(route);
  };

  return (
    <div className="w-full min-h-screen bg-linear-41 from-white to-gray-300 font-sans text-[#1E2923]">
      <NavBar />

      <main className="w-full mx-auto px-6 md:px-16 pt-5 pb-8 space-y-5">
        {/* BANNER HIJAU */}
        <section className="w-full min-h-45 rounded-2xl border border-[#A99A71]/70 bg-linear-to-r from-[#15563C] via-[#216B4C] to-[#2D7956] text-white px-7 md:px-8 py-7 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_370px] gap-6 items-center">
          <div>
            {!loading && user && (
              <p className="text-lg md:text-xl font-normal">Halo {fullName},</p>
            )}

            <h1 className="mt-1 text-2xl md:text-[30px] font-semibold leading-tight">
              Mari Bangun Skill Anda Hari Ini!
            </h1>
          </div>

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
        {user && (
          <LearningProgress
            skills={learningSkills}
            loading={progressData?.userId !== user.id}
            onOpenSkill={handleOpenSkill}
          />
        )}

        {/* JELAJAHI SKILL SIAP KERJA */}
        <section className="space-y-3 pb-1">
          <h2 className="text-lg md:text-xl font-bold text-[#1E2923]">
            Jelajahi Skill Siap Kerja
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
            {SKILLS_DATA.map((skill) => (
              <div
                key={skill.id}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col h-full group"
              >
                <div className="w-full h-45 shrink-0 bg-gray-100 overflow-hidden">
                  <img
                    src={skill.image}
                    alt={skill.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-base font-semibold text-[#1E2923]">
                    {skill.title}
                  </h3>

                  <p className="text-xs text-[#6C7470] mt-1.5 leading-relaxed">
                    {skill.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleOpenSkill(skill.route)}
                    className="w-full mt-auto pt-3 hover:cursor-pointer"
                  >
                    <span className="w-full h-7.5 rounded-md flex items-center justify-center text-xs font-semibold text-white bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] transition-all">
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
