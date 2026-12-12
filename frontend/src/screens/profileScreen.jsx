import { useEffect, useMemo, useState } from "react";
import { useAuthUser } from "../hooks/useAuthUser";
import { supabase } from "../lib/supabase";

import NavBar from "../components/navbar";
import SkillProgress from "../components/skillProgress";

import { ROADMAP_BY_SKILL } from "../data/roadmapData";

const SKILLS_DATA = [
  {
    id: "excel",
    name: "Mahir Microsoft Excel",
  },
  {
    id: "capcut",
    name: "Kuasai CapCut",
  },
  {
    id: "canva",
    name: "Pandai Desain Canva",
  },
];

function ProfileScreen() {
  const { user, fullName, loading: authLoading } = useAuthUser();

  const [progressData, setProgressData] = useState({
    userId: null,
    stageRows: [],
    quizRows: [],
    error: "",
  });

  // Ambil progress pengguna dari Supabase.
  useEffect(() => {
    if (authLoading || !user?.id) return;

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

        if (stageResult.error) {
          throw stageResult.error;
        }

        if (quizResult.error) {
          throw quizResult.error;
        }

        if (!isCancelled) {
          setProgressData({
            userId: user.id,
            stageRows: stageResult.data ?? [],
            quizRows: quizResult.data ?? [],
            error: "",
          });
        }
      } catch (error) {
        console.error("Gagal mengambil progress profil:", error);

        if (!isCancelled) {
          setProgressData({
            userId: user.id,
            stageRows: [],
            quizRows: [],
            error: "Gagal memuat perkembangan belajar. Silakan muat ulang halaman.",
          });
        }
      }
    };

    loadProgress();

    return () => {
      isCancelled = true;
    };
  }, [authLoading, user?.id]);

  // Status loading.
  const progressLoading =
    authLoading ||
    (!!user?.id && progressData.userId !== user.id);

  // Ambil error hanya dari data pengguna yang sedang login.
  const progressError =
    progressData.userId === user?.id ? progressData.error : "";

  // Hitung progress dan susun daftar tahap setiap skill.
  const profileSkills = useMemo(() => {
    if (
      !user?.id ||
      progressData.userId !== user.id ||
      progressData.error
    ) {
      return [];
    }

    // Tahap materi dan project yang sudah selesai.
    const completedStageKeys = new Set(
      progressData.stageRows
        .filter((row) => row.status === "completed")
        .map((row) => `${row.skill_slug}:${row.stage_code}`),
    );

    // Kuis yang sudah lulus.
    const passedQuizCodes = new Set(
      progressData.quizRows
        .filter(
          (row) => row.status === "completed" && row.is_passed === true,
        )
        .map((row) => row.quiz_code),
    );

    // Semua kuis yang pernah dimulai.
    const attemptedQuizCodes = new Set(
      progressData.quizRows.map((row) => row.quiz_code),
    );

    return SKILLS_DATA.map((skill) => {
      const steps = ROADMAP_BY_SKILL[skill.id]?.steps ?? [];

      if (steps.length === 0) return null;

      // Periksa apakah pengguna sudah mulai skill ini.
      const hasStartedMaterial = progressData.stageRows.some(
        (row) => row.skill_slug === skill.id,
      );

      const hasStartedQuiz = steps.some((step) =>
        attemptedQuizCodes.has(step.id),
      );

      if (!hasStartedMaterial && !hasStartedQuiz) {
        return null;
      }

      // Periksa status setiap tahap.
      const lessons = steps.map((step) => {
        const isQuiz =
          Boolean(step.isQuiz) || /kuis|quiz/i.test(step.type ?? "");

        const isFinal =
          Boolean(step.isFinal) || /project/i.test(step.type ?? "");

        const completed = isQuiz
          ? passedQuizCodes.has(step.id)
          : completedStageKeys.has(`${skill.id}:${step.id}`);

        return {
          id: step.id,
          title: step.title,
          type: isQuiz
            ? "Kuis"
            : isFinal
              ? "Project akhir"
              : "Materi",
          completed,
        };
      });

      const completed = lessons.filter(
        (lesson) => lesson.completed,
      ).length;

      const total = lessons.length;

      const percent = Math.round((completed / total) * 100);

      return {
        id: skill.id,
        name: skill.name,
        completed,
        total,
        percent,
        lessons,
      };
    }).filter(Boolean);
  }, [progressData, user?.id]);

  return (
    <div className="min-h-screen bg-linear-41 from-white to-gray-300 overflow-hidden font-sans">
      <NavBar />

      <main className="px-6 md:px-12 pt-10 pb-14">
        <section className="mb-6">
          <h1 className="text-3xl font-bold text-[#214F3C]">
            Profil
          </h1>

          <p className="text-sm text-[#6C7470] mt-1">
            Kelola profil dan lihat perkembangan belajarmu.
          </p>
        </section>

        {/* INFORMASI PROFIL */}
        <section className="w-full min-h-33.75 rounded-2xl border border-[#B58B35] bg-linear-to-r from-[#15563E] to-[#2E8059] px-7 md:px-10 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-start sm:justify-between gap-4 mb-9">
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-[#F3D99B] uppercase mb-1">
              Nama Tampilan
            </p>

            <h2 className="text-3xl font-semibold text-white">
              {fullName}
            </h2>
          </div>

          <a
            href="/edit-profile"
            className="bg-white text-[#214F3C] text-sm font-semibold px-5 py-3 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
          >
            Edit profil
          </a>
        </section>

        {/* PERKEMBANGAN KETERAMPILAN */}
        <SkillProgress
          skills={profileSkills}
          loading={progressLoading}
          error={progressError}
        />
      </main>
    </div>
  );
}

export default ProfileScreen;