import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

// ==========================================
// HOOK: useProject
//
// Mengelola seluruh logika halaman proyek mandiri:
//   - Memuat progress dan memvalidasi prerequisites dari Supabase
//   - Mengelola state checklist (checked/unchecked)
//   - Menyimpan perubahan checklist ke Supabase (upsert)
//   - Menyelesaikan proyek (upsert + navigate ke roadmap)
// ==========================================

export function useProject({
  skillId,
  userId,
  authLoading,
  skill,
  project,
  finalStep,
  finalStepIndex,
}) {
  const navigate = useNavigate();

  // ==========================================
  // STATE
  // ==========================================

  const [progressData, setProgressData] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [retryVersion, setRetryVersion] = useState(0);

  const [checkedIds, setCheckedIds] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  // ==========================================
  // MEMUAT PROGRESS DAN VALIDASI AKSES
  // ==========================================

  useEffect(() => {
    if (authLoading || !userId || !project || !skill || !finalStep) return;

    let cancelled = false;

    async function loadProjectProgress() {
      try {
        const quizCodes = skill.steps
          .filter((step) => step.isQuiz && !step.isFinal)
          .map((step) => step.id);

        const [stageResult, quizResult] = await Promise.all([
          supabase
            .from("user_stage_progress")
            .select("stage_code, status, checked_project_items, completed_at")
            .eq("user_id", userId)
            .eq("skill_slug", skillId),

          quizCodes.length > 0
            ? supabase
                .from("quiz_attempts")
                .select("quiz_code")
                .eq("user_id", userId)
                .eq("status", "completed")
                .eq("is_passed", true)
                .in("quiz_code", quizCodes)
            : Promise.resolve({ data: [], error: null }),
        ]);

        if (stageResult.error) throw stageResult.error;
        if (quizResult.error) throw quizResult.error;

        if (cancelled) return;

        const stageRows = stageResult.data || [];

        const passedQuizIds = new Set(
          (quizResult.data || []).map((item) => item.quiz_code),
        );

        const stageStatusMap = new Map(
          stageRows.map((item) => [item.stage_code, item.status]),
        );

        // Pastikan seluruh materi dan kuis sebelumnya sudah selesai.
        const prerequisitesCompleted = skill.steps
          .slice(0, finalStepIndex)
          .every((step) => {
            if (step.isQuiz) return passedQuizIds.has(step.id);
            return stageStatusMap.get(step.id) === "completed";
          });

        if (!prerequisitesCompleted) {
          setProgressData({ skillId, isUnlocked: false });
          return;
        }

        const projectRow = stageRows.find(
          (item) => item.stage_code === finalStep.id,
        );

        const validChecklistIds = new Set(
          project.checklist.map((item) => item.id),
        );

        const savedIds = Array.isArray(projectRow?.checked_project_items)
          ? projectRow.checked_project_items.filter((id) =>
              validChecklistIds.has(id),
            )
          : [];

        setCheckedIds(savedIds);
        setIsCompleted(projectRow?.status === "completed");
        setProgressData({ skillId, isUnlocked: true });
        setLoadError("");
      } catch (error) {
        console.error("Gagal memuat progress proyek mandiri:", error);
        if (!cancelled) {
          setLoadError(
            "Progress proyek mandiri gagal dimuat. Silakan coba lagi.",
          );
        }
      }
    }

    loadProjectProgress();

    return () => {
      cancelled = true;
    };
  }, [
    authLoading,
    userId,
    project,
    skill,
    skillId,
    finalStep,
    finalStepIndex,
    retryVersion,
  ]);

  // ==========================================
  // DERIVED: PROGRESS CHECKLIST
  // ==========================================

  const completedCount = useMemo(() => checkedIds.length, [checkedIds]);

  const allChecked =
    project?.checklist?.length > 0 &&
    project.checklist.every((item) => checkedIds.includes(item.id));

  const progressPercent = project?.checklist?.length
    ? Math.round((completedCount / project.checklist.length) * 100)
    : 0;

  // ==========================================
  // HANDLER: MENYIMPAN CHECKLIST
  // ==========================================

  const handleChecklistChange = async (id, checked) => {
    if (isSaving || isCompleted) return;

    const nextIds = checked
      ? [...new Set([...checkedIds, id])]
      : checkedIds.filter((itemId) => itemId !== id);

    setIsSaving(true);
    setSaveError("");

    try {
      const { error } = await supabase.from("user_stage_progress").upsert(
        {
          user_id: userId,
          skill_slug: skillId,
          stage_code: finalStep.id,
          checked_project_items: nextIds,
          status: "in_progress",
          completed_at: null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,skill_slug,stage_code" },
      );

      if (error) throw error;

      setCheckedIds(nextIds);
    } catch (error) {
      console.error("Gagal menyimpan checklist:", error);
      setSaveError(
        "Progress checklist gagal disimpan. Periksa koneksi internet dan coba lagi.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  // ==========================================
  // HANDLER: MENYELESAIKAN PROYEK MANDIRI
  // ==========================================

  const handleCompleteProject = async () => {
    if (!allChecked || isSaving || isCompleted) return;

    setIsSaving(true);
    setSaveError("");

    const completionTime = new Date().toISOString();

    try {
      const { error } = await supabase.from("user_stage_progress").upsert(
        {
          user_id: userId,
          skill_slug: skillId,
          stage_code: finalStep.id,
          checked_project_items: project.checklist.map((item) => item.id),
          status: "completed",
          completed_at: completionTime,
          updated_at: completionTime,
        },
        { onConflict: "user_id,skill_slug,stage_code" },
      );

      if (error) throw error;

      setIsCompleted(true);
      navigate(`/roadmap/${skillId}`, { replace: true });
    } catch (error) {
      console.error("Gagal menyelesaikan proyek mandiri:", error);
      setSaveError(
        "Proyek mandiri gagal ditandai selesai. Silakan coba kembali.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  // ==========================================
  // RETRY
  // ==========================================

  const retryLoad = () => {
    setLoadError("");
    setRetryVersion((prev) => prev + 1);
  };

  return {
    progressData,
    loadError,
    checkedIds,
    isCompleted,
    isSaving,
    saveError,
    completedCount,
    allChecked,
    progressPercent,
    handleChecklistChange,
    handleCompleteProject,
    retryLoad,
  };
}
