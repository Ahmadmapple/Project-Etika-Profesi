import { Fragment } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

import NavBar from "../components/navbar";
import { useAuthUser } from "../hooks/useAuthUser";
import { useRoadmapProgress } from "../hooks/useRoadmapProgress";

// ==========================================
// KONEKTOR ANTAR TAHAP
// ==========================================

// Garis putus-putus melengkung dengan panah di ujungnya —
// menghubungkan lingkaran tahap saat ini ke tahap berikutnya.
function DiagonalDotConnector({ fromRightToLeft }) {
  const variants = [
    { className: "block sm:hidden", width: 120, reach: 10 },
    { className: "hidden sm:block md:hidden", width: 140, reach: 32 },
    { className: "hidden md:block", width: 190, reach: 41 },
  ];

  return (
    <div className="flex justify-center h-11">
      {variants.map((variant) => {
        const centerX = variant.width / 2;
        const startX = fromRightToLeft
          ? centerX + variant.reach
          : centerX - variant.reach;
        const endX = fromRightToLeft
          ? centerX - variant.reach
          : centerX + variant.reach;
        const startY = 5;
        const endY = 38;
        const controlX = (startX + endX) / 2;
        const controlY = (startY + endY) / 2 + 6;

        // Panah di ujung garis mengikuti arah lengkung terakhir.
        const angle = Math.atan2(endY - controlY, endX - controlX);
        const arm = 9;
        const spread = 0.55;
        const arm1X = endX + Math.cos(angle + Math.PI - spread) * arm;
        const arm1Y = endY + Math.sin(angle + Math.PI - spread) * arm;
        const arm2X = endX + Math.cos(angle + Math.PI + spread) * arm;
        const arm2Y = endY + Math.sin(angle + Math.PI + spread) * arm;

        return (
          <svg
            key={variant.width}
            width={variant.width}
            height="44"
            viewBox={`0 0 ${variant.width} 44`}
            fill="none"
            aria-hidden="true"
            className={`${variant.className} overflow-visible`}
          >
            <path
              d={`M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`}
              stroke="#5B8B79"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="8 10"
            />

            <path
              d={`M ${arm1X} ${arm1Y} L ${endX} ${endY} L ${arm2X} ${arm2Y}`}
              stroke="#5B8B79"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      })}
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

      <main className="w-full mx-auto px-3 sm:px-5 md:px-7 lg:px-8 pt-6 pb-20">
        <div className="max-w-[1600px] mx-auto">
          {/* KEMBALI */}
          <div className="mb-4">
            <button
              type="button"
              onClick={() => navigate("/katalog-skill")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white hover:bg-[#F5F8F6] text-[#214F3C] border border-[#B7D0C2] shadow-sm text-xs lg:text-sm font-semibold transition cursor-pointer"
            >
              <ArrowLeft size={15} />
              <span>Kembali ke Katalog</span>
            </button>
          </div>

          {/* HEADER */}
          <header className="max-w-2xl mx-auto text-center space-y-2 mb-10">
            <p className="text-[11px] md:text-xs lg:text-sm font-bold tracking-[0.18em] text-[#B28A43] uppercase">
              {currentSkill.badge}
            </p>

            <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-[40px] font-bold text-[#214F3C] tracking-tight">
              {currentSkill.title}
            </h1>

            <p className="text-xs md:text-sm lg:text-base text-[#65766C] leading-relaxed">
              {currentSkill.subtitle}
            </p>

            {/* PROGRESS */}
            <div className="w-full max-w-sm md:max-w-md mx-auto pt-4 space-y-3">
              <div className="flex items-center justify-between text-xs md:text-sm lg:text-base font-semibold text-[#65766C]">
                <span>Progress belajar</span>

                <span className="text-sm md:text-base lg:text-lg text-[#216A4C]">
                  {progressPercent}%
                </span>
              </div>

              <div className="w-full h-3 md:h-3.5 lg:h-4 bg-[#DCE8E1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#35B86B] rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <p className="text-xs md:text-sm lg:text-base text-[#84938A]">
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
                  className={`w-full min-h-35 bg-white rounded-lg px-3 py-4 sm:px-4 md:px-5 md:py-5 lg:px-6 lg:py-6 border transition-all shadow-sm ${
                    isCurrent
                      ? "border-[#D6B34D] ring-2 ring-[#F4D66F]/30"
                      : isDone
                        ? "border-[#35B86B]"
                        : "border-[#E2EAE5] opacity-75"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-2">
                    <p className="text-[10px] md:text-xs lg:text-sm font-bold tracking-wide text-[#B28A43] uppercase">
                      {stepType}
                    </p>

                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] lg:text-[11px] font-semibold ${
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

                  <h2 className="text-sm md:text-base lg:text-lg font-bold text-[#214F3C] leading-snug">
                    {stepTitle}
                  </h2>

                  <p className="text-xs md:text-sm lg:text-base text-[#65766C] mt-1.5 leading-relaxed">
                    {stepDescription}
                  </p>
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
                      className={`inline-flex items-center gap-1 text-[11px] sm:text-xs lg:text-sm font-bold transition-colors ${
                        isLocked
                          ? "text-[#84938A] cursor-not-allowed"
                          : "text-[#216A4C] hover:text-[#B28A43] cursor-pointer"
                      }`}
                    >
                      <span>{isLocked ? "Terkunci" : stepActionLabel}</span>
                      {isLocked ? null : <ArrowRight size={13} />}
                    </button>
                  </div>
                </div>
              );

              return (
                <Fragment key={step.id}>
                  <div className="grid grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_140px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_190px_minmax(0,1fr)] items-center">
                    <div className="pr-1.5 sm:pr-4 md:pr-5 flex justify-start">
                      {!isRightSide && cardContent}
                    </div>

                    <div
                      className={`flex items-center ${
                        isRightSide
                          ? "justify-end pr-1.5 sm:pr-3 translate-x-1.5 sm:translate-x-2"
                          : "justify-start pl-1.5 sm:pl-3 -translate-x-1.5 sm:-translate-x-2"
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

                    <div className="pl-1.5 sm:pl-4 md:pl-5 flex justify-end">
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
