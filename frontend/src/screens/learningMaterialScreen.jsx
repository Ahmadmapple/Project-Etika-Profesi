
import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  CheckCircle2,
  Clock,
} from "lucide-react";

import NavBar from "../components/navbar";
import { ROADMAP_BY_SKILL } from "../data/roadmapData";
import { LESSON_DATA } from "../data/lessonData";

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

function LearningMaterialContent({ skillId, stepId, onComplete }) {
  const navigate = useNavigate();

  const skill = ROADMAP_BY_SKILL[skillId];
  const currentIndex =
    skill?.steps.findIndex((item) => item.id === stepId) ?? -1;
  const currentStep = currentIndex >= 0 ? skill.steps[currentIndex] : null;

  const material = LESSON_DATA[stepId];
  const resources = material?.resources ?? [];

  // Menyimpan daftar link yang sudah dibuka
  const [openedResourceUrls, setOpenedResourceUrls] = useState([]);

  // Waktu saat semua link sudah dibuka
  const [unlockAt, setUnlockAt] = useState(null);

  // Hitung mundur 60 detik
  const [remainingSeconds, setRemainingSeconds] = useState(60);

  // Timer dimulai setelah seluruh link dibuka
  useEffect(() => {
    if (!unlockAt) return;

    const updateCountdown = () => {
      const secondsLeft = Math.max(
        0,
        Math.ceil((unlockAt - Date.now()) / 1000),
      );

      setRemainingSeconds(secondsLeft);
    };

    updateCountdown();

    const intervalId = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(intervalId);
  }, [unlockAt]);

  // Memastikan seluruh link sudah dibuka
  const allResourcesOpened =
    resources.length > 0 &&
    resources.every((resource) =>
      openedResourceUrls.includes(resource.url),
    );

  // Tombol hanya aktif setelah semua link dibuka dan timer selesai
  const canContinue =
    allResourcesOpened && remainingSeconds === 0;

  // Format waktu menjadi MM:SS
  const formattedTime = `${String(
    Math.floor(remainingSeconds / 60),
  ).padStart(2, "0")}:${String(remainingSeconds % 60).padStart(2, "0")}`;

  // Mencatat link yang dibuka pengguna
  const handleResourceOpen = (url) => {
    const nextOpenedUrls = [
      ...new Set([...openedResourceUrls, url]),
    ];

    setOpenedResourceUrls(nextOpenedUrls);

    // Jika semua link sudah dibuka, mulai timer 60 detik
    const allOpened = resources.every((resource) =>
      nextOpenedUrls.includes(resource.url),
    );

    if (allOpened && resources.length > 0) {
      setUnlockAt((currentUnlockAt) =>
        currentUnlockAt ?? Date.now() + 60_000,
      );
    }
  };

  // Melanjutkan setelah persyaratan terpenuhi
  const handleContinue = async () => {
    if (!canContinue) return;

    if (onComplete) {
      await onComplete({
        skillId,
        stepId: currentStep.id,
      });
    }

    navigate(`/roadmap/${skillId}`);
  };

  if (
    !skill ||
    !currentStep ||
    currentStep.isQuiz ||
    currentStep.isFinal ||
    !material
  ) {
    return (
      <Navigate
        to={skill ? `/roadmap/${skillId}` : "/"}
        replace
      />
    );
  }

  return (
    <div className="min-h-screen w-full bg-linear-41 from-white to-gray-300 font-sans text-[#1E2923]">
      <NavBar />

      <main className="mx-auto w-full px-6 md:px-12 pt-8 pb-12">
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

          <h1 className="mt-2 text-2xl md:text-4xl font-bold leading-tight text-[#214F3C]">
            {currentStep.title}
          </h1>

          <p className="mt-3 text-sm md:text-base text-[#6C7470]">
            Pelajari konsepnya, lalu kerjakan latihan untuk tahap ini.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,0.92fr)] gap-6 items-start">

          {/* KOLOM KIRI: RINGKASAN MATERI */}
          <section className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)]">
            <h2 className="text-xl font-semibold text-[#1E2923]">
              Ringkasan materi
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#6C7470]">
              {material.introduction}
            </p>

            {material.paragraphs?.map((paragraph, index) => (
              <p
                key={index}
                className="mt-5 text-sm leading-7 text-[#6C7470]"
              >
                {paragraph}
              </p>
            ))}

            {/* TARGET PRAKTIK */}
            <div className="mt-6 rounded-r-lg border-l-[3px] border-[#D2A83F] bg-[#FBF7E9] px-4 py-4">
              <h3 className="text-sm font-semibold text-[#26342D]">
                Target praktik
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#6C7470]">
                {material.targetPractice}
              </p>
            </div>
          </section>

          {/* KOLOM KANAN: LINK MATERI */}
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
                  {openedResourceUrls.length} / {resources.length}
                </span>
              </div>

              <div className="w-full h-1.5 rounded-full bg-[#D5E3D9] mt-2 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#216A4C] transition-all duration-300"
                  style={{
                    width: `${
                      resources.length
                        ? (openedResourceUrls.length /
                            resources.length) *
                          100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* DAFTAR LINK */}
            <div className="mt-4 flex flex-col gap-3">
              {resources.map((resource) => {
                const isOpened = openedResourceUrls.includes(
                  resource.url,
                );

                return (
                  <a
                    key={resource.url}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      handleResourceOpen(resource.url)
                    }
                    className={`group flex min-h-28 items-center gap-4 rounded-lg border p-4 transition-colors ${
                      isOpened
                        ? "border-[#B7D5C4] bg-[#F5FAF6]"
                        : "border-[#E1E8E3] hover:border-[#B58B35] hover:bg-[#FCFBF7]"
                    }`}
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#EEF5F0] text-[#214F3C]">
                      <BookOpen size={25} />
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
              {!allResourcesOpened ? (
                <>
                  <p className="text-sm font-semibold text-[#26342D]">
                    Buka semua materi terlebih dahulu
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#6C7470]">
                    Buka seluruh tautan di atas. Setelah tautan terakhir
                    dibuka, waktu belajar minimal 1 menit akan dimulai.
                  </p>
                </>
              ) : remainingSeconds > 0 ? (
                <>
                  <div className="flex items-center gap-2">
                    <Clock size={17} className="text-[#B58B35]" />

                    <p className="text-sm font-semibold text-[#26342D]">
                      Waktu membaca materi
                    </p>
                  </div>

                  <p className="mt-2 text-2xl font-bold tabular-nums text-[#214F3C]">
                    {formattedTime}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#6C7470]">
                    Semua tautan sudah dibuka. Silakan pelajari
                    materi sebelum melanjutkan.
                  </p>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      size={17}
                      className="text-[#28714D]"
                    />

                    <p className="text-sm font-semibold text-[#28714D]">
                      Materi selesai dipelajari
                    </p>
                  </div>

                  <p className="mt-1 text-xs text-[#6C7470]">
                    Semua tautan telah dibuka dan waktu membaca
                    minimal telah terpenuhi.
                  </p>
                </>
              )}
            </div>

            {/* TOMBOL LANJUT */}
            <button
              type="button"
              onClick={handleContinue}
              disabled={!canContinue}
              className={`mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all ${
                canContinue
                  ? "bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              {canContinue
                ? onComplete
                  ? "Tandai selesai & lanjut"
                  : "Kembali ke roadmap"
                : !allResourcesOpened
                  ? `Buka semua materi (${openedResourceUrls.length}/${resources.length})`
                  : `Tunggu ${formattedTime}`}
              
              {canContinue && <ArrowRight size={16} />}
            </button>

            {!onComplete && canContinue && (
              <p className="mt-2 text-xs leading-5 text-[#8A948E]">
                Status selesai belum disimpan. Tombol ini hanya
                digunakan untuk kembali ke roadmap.
              </p>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default LearningMaterialScreen;
