import { Fragment, useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

import NavBar from "../components/navbar";
import { useAuthUser } from "../hooks/useAuthUser";
import { supabase } from "../lib/supabase";
import { ROADMAP_BY_SKILL } from "../data/roadmapData";

// ==========================================
// KONEKTOR ANTAR TAHAP
// ==========================================

function DiagonalDotConnector({ fromRightToLeft }) {
  const mobileDots = fromRightToLeft ? [90, 60, 30] : [30, 60, 90];
  const tabletDots = fromRightToLeft ? [102, 70, 38] : [38, 70, 102];
  const desktopDots = fromRightToLeft ? [144, 95, 46] : [46, 95, 144];
  const dotPositions = [6, 22, 38];

  return (
    <div className="flex justify-center h-11">
      <svg
        width="120"
        height="44"
        viewBox="0 0 120 44"
        fill="none"
        aria-hidden="true"
        className="block sm:hidden overflow-visible"
      >
        {mobileDots.map((x, i) => (
          <circle key={i} cx={x} cy={dotPositions[i]} r="6" fill="#5B8B79" />
        ))}
      </svg>

      <svg
        width="140"
        height="44"
        viewBox="0 0 140 44"
        fill="none"
        aria-hidden="true"
        className="hidden sm:block md:hidden overflow-visible"
      >
        {tabletDots.map((x, i) => (
          <circle key={i} cx={x} cy={dotPositions[i]} r="6" fill="#5B8B79" />
        ))}
      </svg>

      <svg
        width="190"
        height="44"
        viewBox="0 0 190 44"
        fill="none"
        aria-hidden="true"
        className="hidden md:block overflow-visible"
      >
        {desktopDots.map((x, i) => (
          <circle key={i} cx={x} cy={dotPositions[i]} r="6" fill="#5B8B79" />
        ))}
      </svg>
    </div>
  );
}

// ==========================================
// ROADMAP
// ==========================================

function RoadmapScreen() {
  const navigate = useNavigate();
  const { skillId } = useParams();

  const { user, loading: authLoading } = useAuthUser();
  const userId = user?.id;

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
            .eq("is_passed", true),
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
  // VALIDASI LOGIN DAN LOADING
  // ==========================================

  if (!currentSkill) {
    return <Navigate to="/katalog-skill" replace />;
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-[#CED5D5] flex items-center justify-center font-sans">
        <p className="text-sm text-[#6C7470]">Memuat akun...</p>
      </div>
    );
  }

  if (!userId) {
    return <Navigate to="/login" replace />;
  }

  const currentLoadError =
    progressError?.skillId === skillId ? progressError.message : "";

  const hasCurrentSnapshot = progressSnapshot?.skillId === skillId;

  if (!hasCurrentSnapshot && !currentLoadError) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-[#CED5D5] flex items-center justify-center font-sans">
        <p className="text-sm text-[#6C7470]">Memuat progress belajar...</p>
      </div>
    );
  }

  if (currentLoadError) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-[#CED5D5] flex items-center justify-center px-5 font-sans">
        <div className="w-full max-w-md rounded-xl border border-[#E4E8E5] bg-white p-7 text-center shadow-sm">
          <h2 className="text-lg font-bold text-[#214F3C]">
            Progress gagal dimuat
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#6C7470]">
            {currentLoadError}
          </p>

          <button
            type="button"
            onClick={() => {
              setProgressError(null);
              setRetryVersion((prev) => prev + 1);
            }}
            className="mt-5 rounded-lg bg-[#214F3C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163C2D]"
          >
            Coba lagi
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // MENGOLAH STATUS TAHAP
  // ==========================================

  const steps = currentSkill.steps;

  const stageProgressMap = new Map(
    progressSnapshot.stageRows.map((item) => [item.stage_code, item.status]),
  );

  const passedQuizIds = new Set(progressSnapshot.passedQuizIds);

  // Kuis hanya dianggap selesai jika pengguna berhasil lulus.
  const rawCompletedIds = new Set(
    steps
      .filter((step) => {
        if (step.isQuiz) {
          return passedQuizIds.has(step.id);
        }

        return stageProgressMap.get(step.id) === "completed";
      })
      .map((step) => step.id),
  );

  // Tahap pertama yang belum selesai menjadi tahap aktif.
  const currentStageIndex = steps.findIndex(
    (step) => !rawCompletedIds.has(step.id),
  );

  // Tahap setelah tahap aktif akan terkunci.
  const isStepLocked = (idx) => {
    return currentStageIndex !== -1 && idx > currentStageIndex;
  };

  // Tahap selesai yang valid.
  const completedIds = steps
    .filter((step, idx) => !isStepLocked(idx) && rawCompletedIds.has(step.id))
    .map((step) => step.id);

  const completedCount = completedIds.length;
  const totalSteps = steps.length;

  const progressPercent = totalSteps
    ? Math.round((completedCount / totalSteps) * 100)
    : 0;

  // ==========================================
  // MEMBUKA TAHAP
  // ==========================================

  const handleOpenStep = (step, isLocked) => {
    if (isLocked) return;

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
  // TAMPILAN ROADMAP
  // ==========================================

  return (
    <div className="w-full min-h-screen font-sans text-[#1E2923] bg-linear-41 from-white to-[#CED5D5]">
      <NavBar />

      <main className="w-full mx-auto px-3 sm:px-5 md:px-7 lg:px-8 pt-6 pb-20">
        <div className="max-w-[1600px] mx-auto">
          {/* KEMBALI */}
          <div className="mb-4">
            <button
              type="button"
              onClick={() => navigate("/katalog-skill")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white hover:bg-[#F5F8F6] text-[#214F3C] border border-[#B7D0C2] shadow-sm text-xs font-semibold transition cursor-pointer"
            >
              <ArrowLeft size={15} />
              <span>Kembali ke Katalog</span>
            </button>
          </div>

          {/* HEADER */}
          <header className="max-w-2xl mx-auto text-center space-y-2 mb-10">
            <p className="text-[11px] md:text-xs font-bold tracking-[0.18em] text-[#B28A43] uppercase">
              {currentSkill.badge}
            </p>

            <h1 className="text-2xl md:text-3xl font-bold text-[#214F3C] tracking-tight">
              {currentSkill.title}
            </h1>

            <p className="text-xs md:text-sm text-[#65766C] leading-relaxed">
              {currentSkill.subtitle}
            </p>

            {/* PROGRESS */}
            <div className="w-full max-w-sm md:max-w-md mx-auto pt-4 space-y-3">
              <div className="flex items-center justify-between text-xs md:text-sm font-semibold text-[#65766C]">
                <span>Progress belajar</span>

                <span className="text-sm md:text-base text-[#216A4C]">
                  {progressPercent}%
                </span>
              </div>

              <div className="w-full h-3 md:h-3.5 bg-[#DCE8E1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#35B86B] rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <p className="text-xs md:text-sm text-[#84938A]">
                {completedCount} / {totalSteps} tahapan selesai
              </p>
            </div>
          </header>

          {/* SEMUA TAHAP */}
          <section className="relative w-full max-w-[1600px] mx-auto">
            {steps.map((step, idx) => {
              const isRightSide = idx % 2 === 0;
              const isCurrent = currentStageIndex === idx;
              const isDone =
                !isStepLocked(idx) && rawCompletedIds.has(step.id);
              const isLocked = isStepLocked(idx);
              const isLast = idx === totalSteps - 1;

              // ==========================================
              // PENYESUAIAN TAMPILAN PROYEK MANDIRI
              // ==========================================

              const stepType = step.isFinal
                ? "PROYEK MANDIRI"
                : step.type;

              const stepTitle = step.isFinal
                ? "Proyek Mandiri"
                : step.title;

              const stepDescription = step.isFinal
                ? "Terapkan keterampilan yang telah dipelajari melalui proyek mandiri. Kerjakan sesuai panduan dan gunakan checklist untuk memantau proses pengerjaan. Hasil proyek dapat disimpan sebagai portofolio pribadi."
                : step.description;

              const stepActionLabel = step.isFinal
                ? "Lihat Proyek Mandiri"
                : step.actionLabel;

              const circleStyle = isCurrent
                ? "bg-[#F4D66F] text-[#214F3C] border-[#D6B34D] ring-4 ring-[#F4D66F]/30"
                : isDone
                  ? "bg-[#35B86B] text-white border-[#35B86B]"
                  : "bg-[#205640] text-white border-[#205640]";

              const statusLabel = isDone
                ? "Selesai"
                : isCurrent
                  ? "Tahap saat ini"
                  : "Terkunci";

              const cardContent = (
                <div
                  className={`w-full min-h-35 bg-white rounded-lg px-4 py-4 md:px-5 md:py-5 border transition-all shadow-sm ${
                    isCurrent
                      ? "border-[#D6B34D] ring-2 ring-[#F4D66F]/30"
                      : isDone
                        ? "border-[#35B86B]"
                        : "border-[#E2EAE5] opacity-75"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="text-[10px] md:text-xs font-bold tracking-wide text-[#B28A43] uppercase">
                      {stepType}
                    </p>

                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                        isDone
                          ? "bg-[#DDF5E5] text-[#237A46]"
                          : isCurrent
                            ? "bg-[#FFF4C9] text-[#8C6A13]"
                            : "bg-[#E9F0EC] text-[#205640]"
                      }`}
                    >
                      {statusLabel}
                    </span>
                  </div>

                  <h2 className="text-sm md:text-base font-bold text-[#214F3C] leading-snug">
                    {stepTitle}
                  </h2>

                  <p className="text-xs md:text-sm text-[#65766C] mt-1.5 leading-relaxed">
                    {stepDescription}
                  </p>

                  <div className="mt-3 flex items-center justify-between">
                    <button
                      type="button"
                      disabled={isLocked}
                      onClick={() => handleOpenStep(step, isLocked)}
                      title={
                        isLocked
                          ? "Selesaikan tahap sebelumnya terlebih dahulu."
                          : ""
                      }
                      className={`inline-flex items-center gap-1 text-xs font-bold transition-colors ${
                        isLocked
                          ? "text-[#84938A] cursor-not-allowed"
                          : "text-[#216A4C] hover:text-[#B28A43] cursor-pointer"
                      }`}
                    >
                      <span>
                        {isLocked ? "Terkunci" : stepActionLabel}
                      </span>

                      {isLocked ? null : <ArrowRight size={13} />}
                    </button>
                  </div>
                </div>
              );

              return (
                <Fragment key={step.id}>
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 sm:gap-0 sm:grid-cols-[minmax(0,1fr)_140px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_190px_minmax(0,1fr)] items-center">
                    <div
                      className={`justify-start p-0 sm:pr-4 md:pr-5 ${
                        !isRightSide
                          ? "flex col-start-2 row-start-1 sm:col-start-auto sm:row-start-auto"
                          : "hidden sm:flex sm:justify-start sm:pr-4 md:pr-5"
                      }`}
                    >
                      {!isRightSide && cardContent}
                    </div>

                    <div
                      className={`flex items-center justify-center col-start-1 row-start-1 sm:col-start-auto sm:row-start-auto ${
                        isRightSide
                          ? "sm:justify-end sm:pr-3 sm:translate-x-2"
                          : "sm:justify-start sm:pl-3 sm:-translate-x-2"
                      }`}
                    >
                      <button
                        type="button"
                        disabled={isLocked}
                        onClick={() => handleOpenStep(step, isLocked)}
                        aria-label={`${stepTitle} - ${statusLabel}`}
                        title={
                          isLocked
                            ? "Selesaikan tahap sebelumnya terlebih dahulu."
                            : stepTitle
                        }
                        className={`w-15 h-15 sm:w-17 sm:h-17 md:w-21 md:h-21 rounded-full border-2 flex items-center justify-center font-bold text-xl md:text-2xl shadow-md transition-all ${
                          isLocked
                            ? "cursor-not-allowed"
                            : "hover:scale-105 cursor-pointer"
                        } ${circleStyle}`}
                      >
                        {step.isFinal ? (
                          <Star size={24} className="fill-current" />
                        ) : (
                          step.label
                        )}
                      </button>
                    </div>

                    <div
                      className={`justify-start p-0 sm:pl-4 md:pl-5 ${
                        isRightSide
                          ? "flex col-start-2 row-start-1 sm:col-start-auto sm:row-start-auto sm:justify-end"
                          : "hidden sm:flex sm:justify-end sm:pl-4 md:pl-5"
                      }`}
                    >
                      {isRightSide && cardContent}
                    </div>
                  </div>

                  {!isLast && (
                    <DiagonalDotConnector fromRightToLeft={isRightSide} />
                  )}
                </Fragment>
              );
            })}
          </section>

          {/* SELESAI 100% */}
          {progressPercent === 100 && (
            <div className="mt-10 mx-auto max-w-xl rounded-xl border border-[#B7DCC4] bg-white p-6 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DDF5E5] text-[#237A46]">
                <Star size={23} className="fill-current" />
              </div>

              <h2 className="mt-3 text-lg font-bold text-[#214F3C]">
                Selamat, roadmap telah diselesaikan!
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#6C7470]">
                Semua materi, kuis, dan proyek mandiri pada keterampilan ini
                telah berhasil kamu selesaikan.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default RoadmapScreen;