import { Fragment } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

import NavBar from "../components/navbar";
import { useAuthUser } from "../hooks/useAuthUser";
import { useRoadmapProgress } from "../hooks/useRoadmapProgress";

// ==========================================
// KONEKTOR ANTAR TAHAP - TITIK-TITIK SAJA
// ==========================================

function DiagonalDotConnector({ fromRightToLeft }) {
  // Posisi titik-titik diagonal (tanpa garis)
  const mobileDots = fromRightToLeft 
    ? [90, 2, 60, 22, 30, 42]  // kanan -> kiri (turun)
    : [30, 2, 60, 22, 90, 42]; // kiri -> kanan (turun)
  
  const tabletDots = fromRightToLeft
    ? [102, 2, 70, 22, 38, 42]
    : [38, 2, 70, 22, 102, 42];
  
  const desktopDots = fromRightToLeft
    ? [144, 2, 95, 22, 46, 42]
    : [46, 2, 95, 22, 144, 42];

  return (
    <div className="flex justify-center h-11">
      {/* Mobile */}
      <svg
        width="120"
        height="44"
        viewBox="0 0 120 44"
        fill="none"
        aria-hidden="true"
        className="block sm:hidden overflow-visible"
      >
        <circle cx={mobileDots[0]} cy={mobileDots[1]} r="5" fill="#5B8B79" />
        <circle cx={mobileDots[2]} cy={mobileDots[3]} r="5" fill="#5B8B79" />
        <circle cx={mobileDots[4]} cy={mobileDots[5]} r="5" fill="#5B8B79" />
      </svg>

      {/* Tablet */}
      <svg
        width="140"
        height="44"
        viewBox="0 0 140 44"
        fill="none"
        aria-hidden="true"
        className="hidden sm:block md:hidden overflow-visible"
      >
        <circle cx={tabletDots[0]} cy={tabletDots[1]} r="5" fill="#5B8B79" />
        <circle cx={tabletDots[2]} cy={tabletDots[3]} r="5" fill="#5B8B79" />
        <circle cx={tabletDots[4]} cy={tabletDots[5]} r="5" fill="#5B8B79" />
      </svg>

      {/* Desktop */}
      <svg
        width="190"
        height="44"
        viewBox="0 0 190 44"
        fill="none"
        aria-hidden="true"
        className="hidden md:block overflow-visible"
      >
        <circle cx={desktopDots[0]} cy={desktopDots[1]} r="6" fill="#5B8B79" />
        <circle cx={desktopDots[2]} cy={desktopDots[3]} r="6" fill="#5B8B79" />
        <circle cx={desktopDots[4]} cy={desktopDots[5]} r="6" fill="#5B8B79" />
      </svg>
    </div>
  );
}

// ==========================================
// ROADMAP SCREEN
// ==========================================

function RoadmapScreen() {
  const navigate = useNavigate();
  const { skillId } = useParams();

  const { user, loading: authLoading } = useAuthUser();
  const userId = user?.id;

  const {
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
    loadError,
  } = useRoadmapProgress(skillId, userId, authLoading);

  // ==========================================
  // VALIDASI DAN LOADING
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-[#CED5D5] flex items-center justify-center font-sans">
        <p className="text-sm text-[#6C7470]">Memuat progress belajar...</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-[#CED5D5] flex items-center justify-center px-5 font-sans">
        <div className="w-full max-w-md rounded-xl border border-[#E4E8E5] bg-white p-7 text-center shadow-sm">
          <h2 className="text-lg font-bold text-[#214F3C]">
            Progress gagal dimuat
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#6C7470]">{loadError}</p>

          <button
            type="button"
            onClick={retryLoad}
            className="mt-5 rounded-lg bg-[#214F3C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163C2D]"
          >
            Coba lagi
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // TAMPILAN ROADMAP
  // ==========================================

  return (
    <div className="w-full min-h-screen font-sans text-[#1E2923] bg-linear-41 from-white to-[#CED5D5]">
      <NavBar />

      <main className="w-full mx-auto px-4 sm:px-5 md:px-7 lg:px-8 pt-5 pb-20">
        <div className="max-w-[1600px] mx-auto">
          {/* KEMBALI */}
          <div className="mb-3 sm:mb-4">
            <button
              type="button"
              onClick={() => navigate("/katalog-skill")}
              className="inline-flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-md bg-white hover:bg-[#F5F8F6] text-[#214F3C] border border-[#B7D0C2] shadow-sm text-[10px] sm:text-xs font-semibold transition cursor-pointer"
            >
              <ArrowLeft size={12} className="sm:w-[15px] sm:h-[15px]" />
              <span>Kembali ke Katalog</span>
            </button>
          </div>

          {/* HEADER */}
          <header className="max-w-2xl mx-auto text-center space-y-2 mb-8 sm:mb-10">
            <p className="text-[9px] sm:text-[10px] md:text-xs font-bold tracking-[0.18em] text-[#B28A43] uppercase">
              {currentSkill.badge}
            </p>

            <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-[#214F3C] tracking-tight px-2">
              {currentSkill.title}
            </h1>

            <p className="text-[11px] sm:text-xs md:text-sm text-[#65766C] leading-relaxed px-2">
              {currentSkill.subtitle}
            </p>

            {/* PROGRESS */}
            <div className="w-full max-w-sm md:max-w-md mx-auto pt-3 sm:pt-4 space-y-2 px-2">
              <div className="flex items-center justify-between text-[10px] sm:text-[11px] md:text-sm font-semibold text-[#65766C]">
                <span>Progress belajar</span>

                <span className="text-xs sm:text-sm md:text-base text-[#216A4C]">
                  {progressPercent}%
                </span>
              </div>

              <div className="w-full h-2 sm:h-2.5 md:h-3.5 bg-[#DCE8E1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#35B86B] rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <p className="text-[10px] sm:text-xs md:text-sm text-[#84938A]">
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

              const stepType = step.isFinal ? "PROYEK MANDIRI" : step.type;
              const stepTitle = step.isFinal ? "Proyek Mandiri" : step.title;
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
                  className={`w-full bg-white rounded-lg px-3 py-2.5 sm:px-4 sm:py-3 md:px-5 md:py-4 border transition-all shadow-sm ${
                    isCurrent
                      ? "border-[#D6B34D] ring-1 sm:ring-2 ring-[#F4D66F]/30"
                      : isDone
                        ? "border-[#35B86B]"
                        : "border-[#E2EAE5] opacity-75"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 sm:gap-2 mb-1 sm:mb-1.5">
                    <p className="text-[8px] sm:text-[9px] md:text-xs font-bold tracking-wide text-[#B28A43] uppercase">
                      {stepType}
                    </p>

                    <span
                      className={`shrink-0 rounded-full px-1.5 py-0.5 sm:px-2 text-[7px] sm:text-[8px] md:text-[9px] font-semibold leading-tight ${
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

                  <h2 className="text-xs sm:text-sm md:text-base font-bold text-[#214F3C] leading-snug">
                    {stepTitle}
                  </h2>

                  <p className="text-[10px] sm:text-xs md:text-sm text-[#65766C] mt-1 sm:mt-1.5 leading-relaxed line-clamp-2 sm:line-clamp-3 md:line-clamp-none">
                    {stepDescription}
                  </p>

                  <div className="mt-2 sm:mt-2.5 md:mt-3 flex items-center justify-between">
                    <button
                      type="button"
                      disabled={isLocked}
                      onClick={() => handleOpenStep(step, isLocked)}
                      title={
                        isLocked
                          ? "Selesaikan tahap sebelumnya terlebih dahulu."
                          : ""
                      }
                      className={`inline-flex items-center gap-0.5 sm:gap-1 text-[10px] sm:text-xs font-bold transition-colors ${
                        isLocked
                          ? "text-[#84938A] cursor-not-allowed"
                          : "text-[#216A4C] hover:text-[#B28A43] cursor-pointer"
                      }`}
                    >
                      <span>{isLocked ? "Terkunci" : stepActionLabel}</span>
                      {isLocked ? null : <ArrowRight size={11} className="sm:w-3 sm:h-3" />}
                    </button>
                  </div>
                </div>
              );

              return (
                <Fragment key={step.id}>
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 sm:gap-0 sm:grid-cols-[minmax(0,1fr)_140px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_190px_minmax(0,1fr)] items-center">
                    {/* Card kiri */}
                    <div
                      className={`justify-start p-0 sm:pr-3 md:pr-5 ${
                        isRightSide
                          ? "hidden sm:flex"
                          : "flex col-start-2 row-start-1 sm:col-start-auto sm:row-start-auto"
                      }`}
                    >
                      {!isRightSide && cardContent}
                    </div>

                    {/* Lingkaran tengah */}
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
                        className={`w-11 h-11 sm:w-14 sm:h-14 md:w-17 md:h-17 lg:w-21 lg:h-21 rounded-full border-2 flex items-center justify-center font-bold text-sm sm:text-lg md:text-xl lg:text-2xl shadow-md transition-all ${
                          isLocked
                            ? "cursor-not-allowed"
                            : "hover:scale-105 cursor-pointer"
                        } ${circleStyle}`}
                      >
                        {step.isFinal ? (
                          <Star size={16} className="fill-current sm:w-5 sm:h-5 md:w-6 md:h-6" />
                        ) : (
                          step.label
                        )}
                      </button>
                    </div>

                    {/* Card kanan */}
                    <div
                      className={`justify-start p-0 sm:pl-3 md:pl-5 ${
                        !isRightSide
                          ? "hidden sm:flex sm:justify-end"
                          : "flex col-start-2 row-start-1 sm:col-start-auto sm:row-start-auto sm:justify-end"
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
            <div className="mt-8 sm:mt-10 mx-auto max-w-xl rounded-xl border border-[#B7DCC4] bg-white p-4 sm:p-5 md:p-6 text-center shadow-sm">
              <div className="mx-auto flex h-9 w-9 sm:h-10 sm:w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-[#DDF5E5] text-[#237A46]">
                <Star size={18} className="fill-current sm:w-5 sm:h-5 md:w-[23px] md:h-[23px]" />
              </div>

              <h2 className="mt-2.5 sm:mt-3 text-sm sm:text-base md:text-lg font-bold text-[#214F3C]">
                Selamat, roadmap telah diselesaikan!
              </h2>

              <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs md:text-sm leading-6 text-[#6C7470] px-2">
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
