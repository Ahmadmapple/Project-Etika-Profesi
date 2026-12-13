import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function getCurrentTimestamp() {
  return Date.now();
}

// ==========================================
// HOOK: useMaterialProgress
//
// Mengelola progress materi belajar pengguna:
//   - Memuat dan menyimpan URL sumber yang sudah dibuka ke Supabase
//   - Menjalankan countdown timer 60 detik setelah semua link dibuka
//   - Menyediakan handleResourceOpen dan handleContinue
// ==========================================

export function useMaterialProgress({
  skillId,
  stepId,
  userId,
  authLoading,
  resources = [],
  onComplete,
}) {
  const navigate = useNavigate();

  // ==========================================
  // STATE
  // ==========================================

  const [progressLoading, setProgressLoading] = useState(true);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [progressError, setProgressError] = useState("");

  const [openedResourceUrls, setOpenedResourceUrls] = useState([]);
  const [timerStartedAt, setTimerStartedAt] = useState(null);
  const [remainingSeconds, setRemainingSeconds] = useState(60);

  const [isCompleted, setIsCompleted] = useState(false);
  const [completedAt, setCompletedAt] = useState(null);

  // ==========================================
  // MEMUAT PROGRESS DARI SUPABASE
  // ==========================================

  useEffect(() => {
    if (authLoading || !userId) return;

    let cancelled = false;

    async function loadProgress() {
      const { data, error } = await supabase
        .from("user_stage_progress")
        .select("opened_resource_urls, timer_started_at, status, completed_at")
        .eq("user_id", userId)
        .eq("skill_slug", skillId)
        .eq("stage_code", stepId)
        .maybeSingle();

      if (cancelled) return;

      if (error) {
        console.error("Gagal memuat progress materi:", error);
        setProgressError(
          "Progress materi gagal dimuat. Silakan muat ulang halaman.",
        );
        setProgressLoading(false);
        return;
      }

      const savedUrls = Array.isArray(data?.opened_resource_urls)
        ? data.opened_resource_urls
        : [];

      const savedTimer = data?.timer_started_at
        ? new Date(data.timer_started_at).getTime()
        : null;

      setOpenedResourceUrls(savedUrls);
      setTimerStartedAt(Number.isFinite(savedTimer) ? savedTimer : null);
      setIsCompleted(data?.status === "completed");
      setCompletedAt(data?.completed_at || null);

      setProgressLoaded(true);
      setProgressLoading(false);
    }

    loadProgress();

    return () => {
      cancelled = true;
    };
  }, [authLoading, userId, skillId, stepId]);

  // ==========================================
  // MENYIMPAN PROGRESS KE SUPABASE
  // ==========================================

  const saveMaterialProgress = async ({
    openedUrls = openedResourceUrls,
    nextTimerStartedAt = timerStartedAt,
    status = isCompleted ? "completed" : "in_progress",
    nextCompletedAt = completedAt,
  } = {}) => {
    if (!userId || !progressLoaded) {
      throw new Error("Progress pengguna belum siap disimpan.");
    }

    const { error } = await supabase.from("user_stage_progress").upsert(
      {
        user_id: userId,
        skill_slug: skillId,
        stage_code: stepId,
        opened_resource_urls: openedUrls,
        timer_started_at: nextTimerStartedAt
          ? new Date(nextTimerStartedAt).toISOString()
          : null,
        status,
        completed_at: nextCompletedAt,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,skill_slug,stage_code" },
    );

    if (error) throw error;

    setProgressError("");
  };

  // ==========================================
  // DERIVED: STATUS LINK DAN TIMER
  // ==========================================

  const openedResourceCount = resources.filter((resource) =>
    openedResourceUrls.includes(resource.url),
  ).length;

  const allResourcesOpened =
    resources.length > 0 && openedResourceCount === resources.length;

  // ==========================================
  // TIMER BELAJAR (60 detik)
  // ==========================================

  useEffect(() => {
    if (!timerStartedAt) return;

    const updateCountdown = () => {
      const secondsLeft = Math.max(
        0,
        Math.ceil((timerStartedAt + 60_000 - Date.now()) / 1000),
      );
      setRemainingSeconds(secondsLeft);
    };

    const timeoutId = window.setTimeout(updateCountdown, 0);
    const intervalId = window.setInterval(updateCountdown, 1000);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [timerStartedAt]);

  const canContinue =
    isCompleted || (allResourcesOpened && remainingSeconds === 0);

  const formattedTime = `${String(Math.floor(remainingSeconds / 60)).padStart(2, "0")}:${String(remainingSeconds % 60).padStart(2, "0")}`;

  // ==========================================
  // HANDLER: MEMBUKA LINK MATERI
  // ==========================================

  const handleResourceOpen = async (url) => {
    if (!progressLoaded || progressLoading) return;

    const nextOpenedUrls = [...new Set([...openedResourceUrls, url])];

    const nextAllOpened =
      resources.length > 0 &&
      resources.every((resource) => nextOpenedUrls.includes(resource.url));

    // Timer dimulai ketika link terakhir dibuka.
    const nextTimerStartedAt = nextAllOpened
      ? (timerStartedAt ?? getCurrentTimestamp())
      : timerStartedAt;

    setOpenedResourceUrls(nextOpenedUrls);

    if (nextAllOpened && !timerStartedAt) {
      setTimerStartedAt(nextTimerStartedAt);
    }

    try {
      await saveMaterialProgress({
        openedUrls: nextOpenedUrls,
        nextTimerStartedAt,
      });
    } catch (error) {
      console.error("Gagal menyimpan progress materi:", error);
      setProgressError(
        "Gagal menyimpan progress. Periksa koneksi internet dan coba lagi.",
      );
    }
  };

  // ==========================================
  // HANDLER: MENYELESAIKAN MATERI
  // ==========================================

  const handleContinue = async (currentStep) => {
    if (!canContinue || !progressLoaded) return;

    const completionTime = completedAt || new Date().toISOString();

    try {
      await saveMaterialProgress({
        openedUrls: openedResourceUrls,
        nextTimerStartedAt: timerStartedAt,
        status: "completed",
        nextCompletedAt: completionTime,
      });

      setIsCompleted(true);
      setCompletedAt(completionTime);

      if (onComplete) {
        await onComplete({ skillId, stepId: currentStep.id });
      }

      navigate(`/roadmap/${skillId}`);
    } catch (error) {
      console.error("Gagal menyelesaikan materi:", error);
      setProgressError("Progress gagal disimpan. Silakan coba kembali.");
    }
  };

  return {
    progressLoading,
    progressLoaded,
    progressError,
    openedResourceUrls,
    openedResourceCount,
    allResourcesOpened,
    remainingSeconds,
    formattedTime,
    isCompleted,
    canContinue,
    handleResourceOpen,
    handleContinue,
  };
}
