import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  CheckCircle2,
  Clock,
  PlayCircle,
} from "lucide-react";

import NavBar from "../components/navbar";
import { useAuthUser } from "../hooks/useAuthUser";
import { useMaterialProgress } from "../hooks/useMaterialProgress";

import { ROADMAP_BY_SKILL } from "../data/roadmapData";
import { LESSON_DATA } from "../data/lessonData";

// ==========================================
// KOMPONEN UTAMA
// ==========================================

function LearningMaterialScreen({ onComplete }) {
  const { skillId, stepId } = useParams();

  return (
    <LearningMaterialContent
      key={`${skillId}-${stepId}`}
      skillId={skillId}
      stepId={stepId}
      onComplete={onComplete}
    />
  );
}

// ==========================================
// KONTEN MATERI
// ==========================================

function LearningMaterialContent({ skillId, stepId, onComplete }) {
  const { user, loading: authLoading } = useAuthUser();
  const userId = user?.id;

  const skill = ROADMAP_BY_SKILL[skillId];
  const currentIndex =
    skill?.steps.findIndex((item) => item.id === stepId) ?? -1;
  const currentStep = currentIndex >= 0 ? skill.steps[currentIndex] : null;

  const material = LESSON_DATA[stepId];
  const resources = material?.resources ?? [];

  const {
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
  } = useMaterialProgress({
    skillId,
    stepId,
    userId,
    authLoading,
    resources,
    onComplete,
  });

  // ==========================================
  // VALIDASI DATA
  // ==========================================

  if (
    !skill ||
    !currentStep ||
    currentStep.isQuiz ||
    currentStep.isFinal ||
    !material
  ) {
    return <Navigate to={skill ? `/roadmap/${skillId}` : "/"} replace />;
  }

  // ==========================================
  // LOADING
  // ==========================================

  if (authLoading || progressLoading) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-gray-300 flex items-center justify-center font-sans">
        <p className="text-sm text-[#6C7470]">Memuat progress belajar...</p>
      </div>
    );
  }

  // ==========================================
  // TAMPILAN
  // ==========================================

  return (
    <div className="min-h-screen w-full bg-linear-41 from-white to-gray-300 font-sans text-[#1E2923]">
      <NavBar />

      <main className="mx-auto w-full max-w-350 px-6 md:px-12 pt-8 pb-12">
        <Link
          to={`/roadmap/${skillId}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#214F3C] hover:text-[#C79D45] transition-colors"
        >
          <ArrowLeft size={17} />
          Kembali ke roadmap
        </Link>

        {/* JUDUL MATERI */}
        <section className="mt-8 mb-7">
          <p className="text-xs font-semibold tracking-wide text-[#B58B35]">
            {skill.title} · {currentStep.type}
          </p>

          <h1 className="mt-2 text-2xl md:text-4xl lg:text-[40px] font-bold leading-tight text-[#214F3C]">
            {currentStep.title}
          </h1>

          <p className="mt-3 text-sm md:text-base text-[#6C7470]">
            Pelajari konsepnya, lalu kerjakan latihan untuk tahap ini.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,0.92fr)] gap-6 items-start">
          {/* KOLOM KIRI */}
          <section className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)]">
            <h2 className="text-xl font-semibold text-[#1E2923]">
              Ringkasan materi
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#6C7470]">
              {material.introduction}
            </p>

            {material.paragraphs?.map((paragraph, index) => (
              <p key={index} className="mt-5 text-sm leading-7 text-[#6C7470]">
                {paragraph}
              </p>
            ))}

            <div className="mt-6 rounded-r-lg border-l-[3px] border-[#D2A83F] bg-[#FBF7E9] px-4 py-4">
              <h3 className="text-sm font-semibold text-[#26342D]">
                Target praktik
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#6C7470]">
                {material.targetPractice}
              </p>
            </div>
          </section>

          {/* KOLOM KANAN */}
          <section className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)]">
            <p className="text-[11px] font-semibold tracking-widest text-[#B58B35]">
              MATERI BELAJAR
            </p>

            <h2 className="mt-2 text-xl font-semibold text-[#1E2923]">
              Pelajari materi tahap ini
            </h2>

            {/* PROGRESS LINK */}
            <div className="mt-4 rounded-lg bg-[#EEF5F0] border border-[#D4E2D8] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#214F3C]">
                  Progress materi
                </span>

                <span className="text-xs font-bold text-[#214F3C]">
                  {openedResourceCount} / {resources.length}
                </span>
              </div>

              <div className="w-full h-1.5 rounded-full bg-[#D5E3D9] mt-2 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#216A4C] transition-all duration-300"
                  style={{
                    width: `${
                      resources.length
                        ? (openedResourceCount / resources.length) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* DAFTAR LINK */}
            <div className="mt-4 flex flex-col gap-3">
              {resources.map((resource) => {
                const isOpened = openedResourceUrls.includes(resource.url);

                return (
                  <a
                    key={resource.url}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleResourceOpen(resource.url)}
                    className={`group flex min-h-28 items-center gap-4 rounded-lg border p-4 transition-colors ${
                      isOpened
                        ? "border-[#B7D5C4] bg-[#F5FAF6]"
                        : "border-[#E1E8E3] hover:border-[#B58B35] hover:bg-[#FCFBF7]"
                    }`}
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#EEF5F0] text-[#214F3C]">
                      {resource.kind === "Video" ? (
                        <PlayCircle size={25} />
                      ) : resource.kind === "Artikel" ? (
                        <BookOpen size={25} />
                      ) : (
                        <ExternalLink size={25} />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold text-[#B58B35]">
                        {resource.kind} — {resource.source}
                      </p>

                      <h3 className="mt-1 text-sm font-semibold leading-5 text-[#26342D]">
                        {resource.title}
                      </h3>

                      <div className="mt-2 flex items-center gap-1 text-xs">
                        {isOpened ? (
                          <span className="inline-flex items-center gap-1 font-medium text-[#28714D]">
                            <CheckCircle2 size={13} />
                            Sudah dibuka
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#216A4C] group-hover:text-[#B58B35]">
                            Buka materi
                            <ExternalLink size={13} />
                          </span>
                        )}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* INFORMASI TIMER */}
            <div
              className={`mt-5 rounded-lg border p-4 ${
                canContinue
                  ? "bg-[#EEF5F0] border-[#D4E2D8]"
                  : "bg-[#FBF7E9] border-[#EADBB0]"
              }`}
              aria-live="polite"
            >
              {isCompleted ? (
                <>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={17} className="text-[#28714D]" />

                    <p className="text-sm font-semibold text-[#28714D]">
                      Materi sudah diselesaikan
                    </p>
                  </div>

                  <p className="mt-1 text-xs text-[#6C7470]">
                    Progres materi ini telah tersimpan di akunmu.
                  </p>
                </>
              ) : !allResourcesOpened ? (
                <>
                  <p className="text-sm font-semibold text-[#26342D]">
                    Buka semua materi terlebih dahulu
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#6C7470]">
                    Buka seluruh tautan di atas. Setelah tautan terakhir dibuka,
                    waktu belajar minimal 1 menit akan dimulai.
                  </p>
                </>
              ) : remainingSeconds > 0 ? (
                <>
                  <div className="flex items-center gap-2">
                    <Clock size={17} className="text-[#B58B35]" />

                    <p className="text-sm font-semibold text-[#26342D]">
                      Waktu mempelajari materi
                    </p>
                  </div>

                  <p className="mt-2 text-2xl font-bold tabular-nums text-[#214F3C]">
                    {formattedTime}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#6C7470]">
                    Semua tautan sudah dibuka. Silakan pelajari materi sebelum
                    melanjutkan.
                  </p>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={17} className="text-[#28714D]" />

                    <p className="text-sm font-semibold text-[#28714D]">
                      Waktu belajar telah terpenuhi
                    </p>
                  </div>

                  <p className="mt-1 text-xs text-[#6C7470]">
                    Kamu sudah dapat menandai materi ini selesai.
                  </p>
                </>
              )}
            </div>

            {/* PESAN ERROR */}
            {progressError && (
              <div
                role="alert"
                className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"
              >
                {progressError}
              </div>
            )}

            {/* TOMBOL SELESAI */}
            <button
              type="button"
              onClick={() => handleContinue(currentStep)}
              disabled={!canContinue || !progressLoaded}
              className={`mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all ${
                canContinue && progressLoaded
                  ? "bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              {isCompleted
                ? "Kembali ke roadmap"
                : canContinue
                  ? "Tandai selesai & lanjut"
                  : !allResourcesOpened
                    ? `Buka semua materi (${openedResourceCount}/${resources.length})`
                    : `Tunggu ${formattedTime}`}

              {canContinue && <ArrowRight size={16} />}
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}

export default LearningMaterialScreen;
