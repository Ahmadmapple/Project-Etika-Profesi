import { Fragment, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

import NavBar from "../components/navbar";
import { ROADMAP_BY_SKILL } from "../data/roadmapData";
import { loadQuizState } from "../utils/quizStorage";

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

function RoadmapScreen() {
  const navigate = useNavigate();
  const { skillId } = useParams();

  const currentSkill = ROADMAP_BY_SKILL[skillId] || ROADMAP_BY_SKILL.excel;

  const [activeIndex, setActiveIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(() => {
    const saved = loadQuizState();
    return saved.completedSteps || {};
  });
  const completedIds = completedSteps[skillId] || [];

  const handleSelectStep = (idx, stepId, markDone = false) => {
    setActiveIndex(idx);

    if (markDone) {
      setCompletedSteps((prev) => {
        const currentIds = prev[skillId] || [];
        return currentIds.includes(stepId)
          ? prev
          : { ...prev, [skillId]: [...currentIds, stepId] };
      });
    }
  };

  // Fungsi untuk membuka materi, kuis, atau project
  const handleOpenStep = (idx, step) => {
    setActiveIndex(idx);

    // Project akhir
    if (step.isFinal) {
      navigate(`/project/${skillId}`);
      return;
    }

    // Kuis evaluasi
    if (step.isQuiz) {
      navigate(`/roadmap/${skillId}/quiz/${step.id}`);
      return;
    }

    // Materi biasa
    navigate(`/roadmap/${skillId}/${step.id}`);
  };

  const totalSteps = currentSkill.steps.length;

  const progressPercent = totalSteps
    ? Math.round((completedIds.length / totalSteps) * 100)
    : 0;

  return (
    <div className="w-full min-h-screen font-sans text-[#1E2923] bg-linear-41 from-white to-[#CED5D5]">
      <NavBar />

      <main className="w-full mx-auto px-3 sm:px-5 md:px-7 lg:px-8 pt-6 pb-20">
        <div className="max-w-[1600px] mx-auto">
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

          <header className="max-w-2xl mx-auto text-center space-y-2 mb-12">
            <p className="text-[11px] md:text-xs font-bold tracking-[0.18em] text-[#B28A43] uppercase">
              {currentSkill.badge}
            </p>

            <h1 className="text-2xl md:text-3xl font-bold text-[#214F3C] tracking-tight">
              {currentSkill.title}
            </h1>

            <p className="text-xs md:text-sm text-[#65766C] leading-relaxed">
              {currentSkill.subtitle}
            </p>

            <div className="w-full max-w-sm md:max-w-md mx-auto pt-4 space-y-3">
              <div className="flex items-center justify-between text-xs md:text-sm font-semibold text-[#65766C]">
                <span>Progress belajar</span>

                <span className="text-sm md:text-base text-[#216A4C]">
                  {progressPercent}%
                </span>
              </div>

              <div className="w-full h-3 md:h-3.5 bg-[#DCE8E1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#216A4C] rounded-full transition-all duration-500"
                  style={{
                    width: `${progressPercent}%`,
                  }}
                />
              </div>

              <p className="text-xs md:text-sm text-[#84938A]">
                {completedIds.length} / {totalSteps} tahapan selesai
              </p>
            </div>
          </header>

          <section className="relative w-full max-w-[1600px] mx-auto">
            {currentSkill.steps.map((step, idx) => {
              const isRightSide = idx % 2 === 0;
              const isCurrent = activeIndex === idx;
              const isDone = completedIds.includes(step.id);
              const isLast = idx === totalSteps - 1;

              const circleStyle = isCurrent
                ? "bg-[#F4D66F] text-[#214F3C] border-[#D6B34D] ring-4 ring-[#F4D66F]/30"
                : isDone
                  ? "bg-[#216A4C] text-white border-[#216A4C]"
                  : "bg-[#205640] text-white border-[#205640]";

              const cardContent = (
                <div
                  onClick={() => handleSelectStep(idx, step.id, false)}
                  className={`w-full min-h-35 bg-white rounded-lg px-4 py-4 md:px-5 md:py-5 border transition-all cursor-pointer shadow-sm hover:shadow-md ${
                    isCurrent
                      ? "border-[#D6B34D] ring-2 ring-[#F4D66F]/30"
                      : isDone
                        ? "border-[#B7D5C4]"
                        : "border-[#E2EAE5] hover:border-[#6D9D83]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="text-[10px] md:text-xs font-bold tracking-wide text-[#B28A43] uppercase">
                      {step.type}
                    </p>

                    {isDone && (
                      <span className="shrink-0 rounded-full bg-[#E5F1E9] border border-[#C9DFD0] px-2 py-0.5 text-[9px] font-semibold text-[#28714D]">
                        Selesai
                      </span>
                    )}
                  </div>

                  <h2 className="text-sm md:text-base font-bold text-[#214F3C] leading-snug">
                    {step.title}
                  </h2>

                  <p className="text-xs md:text-sm text-[#65766C] mt-1.5 leading-relaxed">
                    {step.description}
                  </p>

                  <div className="mt-3 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenStep(idx, step);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#216A4C] hover:text-[#B28A43] transition-colors cursor-pointer"
                    >
                      <span>{step.actionLabel}</span>
                      <ArrowRight size={13} />
                    </button>

                    {isDone && (
                      <span className="text-[10px] font-semibold text-[#28714D]">
                        ✓ Selesai
                      </span>
                    )}
                  </div>
                </div>
              );

              return (
                <Fragment key={step.id}>
                  <div className="grid grid-cols-[minmax(0,1fr)_120px_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_140px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_190px_minmax(0,1fr)] items-center">
                    <div className="pr-2 sm:pr-4 md:pr-5 flex justify-start">
                      {!isRightSide && cardContent}
                    </div>

                    <div
                      className={`flex items-center ${
                        isRightSide
                          ? "justify-end pr-2 sm:pr-3 translate-x-2"
                          : "justify-start pl-2 sm:pl-3 -translate-x-2"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectStep(idx, step.id, false)}
                        aria-label={`Langkah ${step.label}`}
                        className={`w-15 h-15 sm:w-17 sm:h-17 md:w-21 md:h-21 rounded-full border-2 flex items-center justify-center font-bold text-xl md:text-2xl shadow-md transition-all hover:scale-105 cursor-pointer ${circleStyle}`}
                      >
                        {step.isFinal ? (
                          <Star size={24} className="fill-current" />
                        ) : (
                          step.label
                        )}
                      </button>
                    </div>

                    <div className="pl-2 sm:pl-4 md:pl-5 flex justify-end">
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
        </div>
      </main>
    </div>
  );
}

export default RoadmapScreen;
