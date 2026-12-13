import { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import { ROADMAP_BY_SKILL } from "../data/roadmapData";

// ==========================================
// KONSTANTA
// ==========================================

const SKILLS_DATA_HOME = [
  { id: "excel", title: "Mahir Microsoft Excel", route: "/roadmap/excel" },
  { id: "capcut", title: "Kuasai CapCut", route: "/roadmap/capcut" },
  { id: "canva", title: "Pandai Desain Canva", route: "/roadmap/canva" },
];

const SKILLS_DATA_PROFILE = [
  { id: "excel", name: "Mahir Microsoft Excel" },
  { id: "capcut", name: "Kuasai CapCut" },
  { id: "canva", name: "Pandai Desain Canva" },
];

// ==========================================
// HOOK: useUserProgress
//
// Mengambil progress materi dan kuis pengguna dari Supabase,
// lalu menghitung:
//   - learningSkills: skill yang sedang dalam proses (untuk homeScreen)
//   - profileSkills:  semua skill yang pernah dimulai dengan detail tahap (untuk profileScreen)
// ==========================================

export function useUserProgress(userId, authLoading) {
  const [progressData, setProgressData] = useState({
    userId: null,
    stageRows: [],
    quizRows: [],
    error: "",
  });

  useEffect(() => {
    if (authLoading || !userId) return;

    let isCancelled = false;

    const loadProgress = async () => {
      try {
        const [stageResult, quizResult] = await Promise.all([
          supabase
            .from("user_stage_progress")
            .select("skill_slug, stage_code, status")
            .eq("user_id", userId),

          supabase
            .from("quiz_attempts")
            .select("quiz_code, is_passed, status")
            .eq("user_id", userId),
        ]);

        if (isCancelled) return;

        if (stageResult.error) throw stageResult.error;
        if (quizResult.error) throw quizResult.error;

        setProgressData({
          userId,
          stageRows: stageResult.data ?? [],
          quizRows: quizResult.data ?? [],
          error: "",
        });
      } catch (error) {
        console.error("Gagal mengambil progress pengguna:", error);

        if (!isCancelled) {
          setProgressData({
            userId,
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
  }, [authLoading, userId]);

  // ==========================================
  // STATUS LOADING DAN ERROR
  // ==========================================

  const loading =
    authLoading || (!!userId && progressData.userId !== userId);

  const error =
    progressData.userId === userId ? progressData.error : "";

  // ==========================================
  // DERIVED: learningSkills (untuk homeScreen)
  // Hanya skill yang sedang dalam proses (completedCount > 0 dan < total).
  // ==========================================

  const learningSkills = useMemo(() => {
    if (!userId || progressData.userId !== userId || progressData.error) {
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

    return SKILLS_DATA_HOME.flatMap((skill) => {
      const steps = ROADMAP_BY_SKILL[skill.id]?.steps ?? [];
      if (steps.length === 0) return [];

      const isStepCompleted = (step) => {
        if (step.isQuiz) return passedQuizCodes.has(step.id);
        return completedStageKeys.has(`${skill.id}:${step.id}`);
      };

      const completedCount = steps.filter(isStepCompleted).length;

      // Hanya tampilkan skill yang sedang dalam proses.
      if (completedCount === 0 || completedCount === steps.length) return [];

      const currentStage = steps.find((step) => !isStepCompleted(step));
      const percent = Math.round((completedCount / steps.length) * 100);

      // Tentukan rute lanjutan berdasarkan tipe tahap berikutnya.
      let continueRoute = skill.route;
      if (currentStage) {
        if (currentStage.isFinal) {
          continueRoute = `/project/${skill.id}`;
        } else if (currentStage.isQuiz) {
          continueRoute = `/roadmap/${skill.id}/quiz/${currentStage.id}`;
        } else {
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
  }, [progressData, userId]);

  // ==========================================
  // DERIVED: profileSkills (untuk profileScreen)
  // Semua skill yang pernah dimulai dengan detail status tiap tahap.
  // ==========================================

  const profileSkills = useMemo(() => {
    if (!userId || progressData.userId !== userId || progressData.error) {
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

    const attemptedQuizCodes = new Set(
      progressData.quizRows.map((row) => row.quiz_code),
    );

    return SKILLS_DATA_PROFILE.map((skill) => {
      const steps = ROADMAP_BY_SKILL[skill.id]?.steps ?? [];
      if (steps.length === 0) return null;

      const hasStartedMaterial = progressData.stageRows.some(
        (row) => row.skill_slug === skill.id,
      );
      const hasStartedQuiz = steps.some((step) =>
        attemptedQuizCodes.has(step.id),
      );

      if (!hasStartedMaterial && !hasStartedQuiz) return null;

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
          type: isQuiz ? "Kuis" : isFinal ? "Project akhir" : "Materi",
          completed,
        };
      });

      const completed = lessons.filter((l) => l.completed).length;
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
  }, [progressData, userId]);

  return {
    loading,
    error,
    learningSkills,
    profileSkills,
  };
}
