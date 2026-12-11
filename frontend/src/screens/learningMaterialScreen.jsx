import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import NavBar from "../components/navbar";
import { ROADMAP_BY_SKILL } from "../data/roadmapData";
import { LESSON_DATA } from "../data/lessonData";

function LearningMaterialScreen({ onComplete }) {
  const { skillId, stepId } = useParams();
  const navigate = useNavigate();

  const skill = ROADMAP_BY_SKILL[skillId];
  const currentIndex = skill?.steps.findIndex((item) => item.id === stepId) ?? -1;
  const currentStep = currentIndex >= 0 ? skill.steps[currentIndex] : null;

  // Halaman ini hanya untuk tahap belajar biasa, bukan kuis atau proyek akhir.
  const material = LESSON_DATA[stepId];

  if (!skill || !currentStep || currentStep.isQuiz || currentStep.isFinal || !material) {
    return <Navigate to={skill ? `/roadmap/${skillId}` : "/"} replace />;
  }

  const handleContinue = async () => {
    // Callback ini dapat dihubungkan ke proses penyimpanan progres Supabase.
    if (onComplete) {
      await onComplete({ skillId, stepId: currentStep.id });
    }

    navigate(`/roadmap/${skillId}`);
  };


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

            <div className="mt-6 rounded-r-lg border-l-[3px] border-[#D2A83F] bg-[#FBF7E9] px-4 py-4">
              <h3 className="text-sm font-semibold text-[#26342D]">
                Target praktik
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#6C7470]">
                {material.targetPractice}
              </p>
            </div>
          </section>

          <section className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)]">
            <p className="text-[11px] font-semibold tracking-widest text-[#B58B35]">
              MATERI BELAJAR
            </p>

            <h2 className="mt-2 text-xl font-semibold text-[#1E2923]">
              Pelajari materi tahap ini
            </h2>

            <div className="mt-4 flex flex-col gap-3">
              {material.resources.map((resource) => (
                <a
                  key={resource.url}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[112px] items-center gap-4 rounded-lg border border-[#E1E8E3] p-4 transition-colors hover:border-[#B58B35] hover:bg-[#FCFBF7]"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#EEF5F0] text-[#214F3C]">
                    <BookOpen size={25} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#B58B35]">
                      {resource.kind} — {resource.source}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold leading-5 text-[#26342D]">
                      {resource.title}
                    </h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm text-[#216A4C] group-hover:text-[#B58B35]">
                      Buka materi <ExternalLink size={13} />
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={handleContinue}
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235]"
            >
              {onComplete ? "Tandai selesai & lanjut" : "Kembali ke roadmap"}
              <ArrowRight size={16} />
            </button>

            {!onComplete && (
              <p className="mt-2 text-xs leading-5 text-[#8A948E]">
                Penyimpanan status selesai belum dihubungkan. Tombol ini untuk kembali ke roadmap.
              </p>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default LearningMaterialScreen;