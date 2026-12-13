import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { ROADMAP_BY_SKILL } from "../data/roadmapData";

// ==========================================
// HOOK: useRoadmapProgress
//
// Mengambil progress per-skill dari Supabase, menghitung status
// tiap tahap (selesai / aktif / terkunci), dan menyediakan
// handler navigasi untuk membuka sebuah tahap.
// ==========================================

export function useRoadmapProgress(skillId, userId, authLoading) {
  const navigate = useNavigate();

  const currentSkill = ROADMAP_BY_SKILL[skillId];

  const [progressSnapshot, setProgressSnapshot] = useState(null);
  const [progressError, setProgressError] = useState(null);
  const [retryVersion, setRetryVersion] = useState(0);

  // ==========================================
  // MEMUAT PROGRESS DARI SUPABASE
  // ==========================================

  useEffect(() => {
    if (authLoading || !userId || !currentSkill) return;

    let cancelled = false;

    async function loadProgress() {
      try {
        const [stageResult, quizResult] = await Promise.all([
          supabase
            .from("user_stage_progress")
            .select("stage_code, status")
            .eq("user_id", userId)
            .eq("skill_slug", skillId),

          supabase
            .from("quiz_attempts")
            .select("quiz_code, is_passed, status")
            .eq("user_id", userId)
            .eq("status", "completed")
            .eq("is_passed", true)
            .in(
              "quiz_code",
              (ROADMAP_BY_SKILL[skillId]?.steps ?? [])
                .filter((s) => s.isQuiz)
                .map((s) => s.id),
            ),
        ]);

        if (stageResult.error) throw stageResult.error;
        if (quizResult.error) throw quizResult.error;

        if (cancelled) return;

        setProgressSnapshot({
          skillId,
          stageRows: stageResult.data || [],
          passedQuizIds: (quizResult.data || []).map(
            (attempt) => attempt.quiz_code,
          ),
        });

        setProgressError(null);
      } catch (error) {
        console.error("Gagal memuat progress roadmap:", error);

        if (!cancelled) {
          setProgressError({
            skillId,
            message:
              "Progress roadmap gagal dimuat. Periksa koneksi internet dan coba lagi.",
          });
        }
      }
    }

    loadProgress();

    return () => {
      cancelled = true;
    };
  }, [authLoading, userId, skillId, currentSkill, retryVersion]);

  // ==========================================
  // MENGOLAH STATUS TAHAP
  // ==========================================

  const steps = currentSkill?.steps ?? [];

  const stageProgressMap = progressSnapshot
    ? new Map(
        progressSnapshot.stageRows.map((item) => [item.stage_code, item.status]),
      )
    : new Map();

  const passedQuizIds = progressSnapshot
    ? new Set(progressSnapshot.passedQuizIds)
    : new Set();

  const rawCompletedIds = new Set(
    steps
      .filter((step) => {
        if (step.isQuiz) return passedQuizIds.has(step.id);
        return stageProgressMap.get(step.id) === "completed";
      })
      .map((step) => step.id),
  );

  // Tahap pertama yang belum selesai menjadi tahap aktif.
  const currentStageIndex = steps.findIndex(
    (step) => !rawCompletedIds.has(step.id),
  );

  const isStepLocked = (idx) =>
    currentStageIndex !== -1 && idx > currentStageIndex;

  const completedIds = steps
    .filter((step, idx) => !isStepLocked(idx) && rawCompletedIds.has(step.id))
    .map((step) => step.id);

  const completedCount = completedIds.length;
  const totalSteps = steps.length;

  const progressPercent = totalSteps
    ? Math.round((completedCount / totalSteps) * 100)
    : 0;

  // ==========================================
  // HANDLER NAVIGASI TAHAP
  // ==========================================

  const handleOpenStep = (step, locked) => {
    if (locked) return;
    if (step.isFinal) {
      navigate(`/project/${skillId}`);
      return;
    }
    if (step.isQuiz) {
      navigate(`/roadmap/${skillId}/quiz/${step.id}`);
      return;
    }
    navigate(`/roadmap/${skillId}/${step.id}`);
  };

  // ==========================================
  // RETRY
  // ==========================================

  const retryLoad = () => {
    setProgressError(null);
    setRetryVersion((prev) => prev + 1);
  };

  // ==========================================
  // STATUS LOADING DAN ERROR
  // ==========================================

  const currentLoadError =
    progressError?.skillId === skillId ? progressError.message : "";

  const hasSnapshot = progressSnapshot?.skillId === skillId;

  const isLoading = !!userId && !hasSnapshot && !currentLoadError;

  return {
    currentSkill,
    steps,
    rawCompletedIds,
    currentStageIndex,
    isStepLocked,
    completedCount,
    totalSteps,
    progressPercent,
    handleOpenStep,
    retryLoad,
    isLoading,
    loadError: currentLoadError,
  };
}
