import { Fragment, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import NavBar from "../components/navbar";
import { ROADMAP_BY_SKILL } from "../data/roadmapData";

function DiagonalDotConnector({ fromRightToLeft }) {
  const startX = fromRightToLeft ? 156 : 44;
  const endX = fromRightToLeft ? 44 : 156;

  return (
    <div className="flex justify-center -my-1">
      <svg width="200" height="112" viewBox="0 0 200 112" fill="none" aria-hidden="true" className="overflow-visible">
        {Array.from({ length: 7 }).map((_, i) => {
          const t = (i + 1) / 8;
          return (
            <circle
              key={i}
              cx={startX + (endX - startX) * t}
              cy={6 + 100 * t}
              r="4.5"
              fill="#5D756A"
              fillOpacity="0.88"
            />
          );
        })}
      </svg>
    </div>
  );
}

function RoadmapScreen() {
  const navigate = useNavigate();
  const { skillId } = useParams();

  const currentSkill = ROADMAP_BY_SKILL[skillId] || ROADMAP_BY_SKILL.excel;
  const [activeIndex, setActiveIndex] = useState(0);
  const [completedIds, setCompletedIds] = useState([]);

  const handleSelectStep = (idx, stepId, markDone = false) => {
    setActiveIndex(idx);
    if (markDone) {
      setCompletedIds((prev) => (prev.includes(stepId) ? prev : [...prev, stepId]));
    }
  };

  const progressPercent = Math.round((completedIds.length / currentSkill.steps.length) * 100);

  return (
    <div
      className="w-full min-h-screen font-sans text-[#1E2923]"
      style={{ background: "linear-gradient(110deg, #F6F7F6 0%, #EBF0EC 55%, #C4D1C9 100%)" }}
    >
      <NavBar />

      <main className="max-w-5xl mx-auto px-5 md:px-10 pt-6 pb-20">
        <div className="mb-3">
          <button
            type="button"
            onClick={() => navigate("/katalog-skill")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/95 hover:bg-white text-[#214F3C] border border-[#214F3C]/20 shadow-2xs text-xs font-semibold transition cursor-pointer"
          >
            <ArrowLeft size={15} />
            <span>Kembali ke Katalog</span>
          </button>
        </div>

        <header className="max-w-lg mx-auto text-center space-y-2 mb-10">
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#6E7873] uppercase">
            {currentSkill.badge}
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1E2923] tracking-tight">
            {currentSkill.title}
          </h1>
          <p className="text-xs md:text-sm text-[#5E6762] leading-relaxed">
            {currentSkill.subtitle}
          </p>

          <div className="w-64 mx-auto pt-2 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-medium text-[#5A6560]">
              <span>Progress belajar</span>
              <span>
                {completedIds.length} / {currentSkill.steps.length} selesai
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#CFD8D3] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#214F3C] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </header>

        <section className="relative max-w-4xl mx-auto">
          {currentSkill.steps.map((step, idx) => {
            const isRightSide = idx % 2 === 0;
            const isCurrent = activeIndex === idx;
            const isDone = completedIds.includes(step.id);
            const isLast = idx === currentSkill.steps.length - 1;

            const circleStyle = isCurrent
              ? "bg-[#DFC16D] text-[#1E2923] border-[#C9A648] ring-4 ring-[#DFC16D]/35"
              : isDone
              ? "bg-[#1B4332] text-white border-[#1B4332]"
              : "bg-[#235441] text-white border-[#235441]";

            const cardContent = (
              <div
                onClick={() => handleSelectStep(idx, step.id, false)}
                className={`w-full max-w-[330px] bg-white rounded-md p-4 border transition cursor-pointer shadow-xs hover:shadow-sm ${
                  isCurrent
                    ? "border-[#DFC16D] ring-2 ring-[#DFC16D]/30"
                    : isDone
                    ? "border-[#214F3C]/45"
                    : "border-white hover:border-[#214F3C]/30"
                }`}
              >
                <p className="text-[10px] font-semibold tracking-wider text-[#8C9590] uppercase mb-1">
                  {step.type}
                </p>
                <h2 className="text-xs md:text-sm font-bold text-[#1E2923] leading-snug">
                  {step.title}
                </h2>
                <p className="text-[11px] text-[#646D68] mt-1 leading-relaxed">
                  {step.description}
                </p>

                <div className="mt-2.5 pt-0.5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectStep(idx, step.id, true);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#214F3C] hover:underline cursor-pointer"
                  >
                    <span>{step.actionLabel}</span>
                    <ArrowRight size={12} />
                  </button>
                  {isDone && (
                    <span className="text-[10px] font-semibold text-[#214F3C]">✓ Selesai</span>
                  )}
                </div>
              </div>
            );

            return (
              <Fragment key={step.id}>
                <div className="grid grid-cols-[1fr_150px_1fr] md:grid-cols-[1fr_200px_1fr] items-center">
                  <div className="pr-2 md:pr-3 flex justify-end">{!isRightSide && cardContent}</div>

                  <div className={`flex items-center ${isRightSide ? "justify-end pr-3" : "justify-start pl-3"}`}>
                    <button
                      type="button"
                      onClick={() => handleSelectStep(idx, step.id, false)}
                      aria-label={`Langkah ${step.label}`}
                      className={`w-12 h-12 md:w-14 md:h-14 rounded-full border-2 flex items-center justify-center font-bold text-sm md:text-base shadow-xs transition hover:scale-105 cursor-pointer ${circleStyle}`}
                    >
                      {step.isFinal ? <Star size={18} className="fill-current" /> : step.label}
                    </button>
                  </div>

                  <div className="pl-2 md:pl-3 flex justify-start">{isRightSide && cardContent}</div>
                </div>

                {!isLast && <DiagonalDotConnector fromRightToLeft={isRightSide} />}
              </Fragment>
            );
          })}
        </section>
      </main>
    </div>
  );
}

export default RoadmapScreen;