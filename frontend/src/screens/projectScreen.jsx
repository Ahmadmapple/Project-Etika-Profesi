import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";

import NavBar from "../components/navbar";
import { PROJECT_DATA } from "../data/projectData";

function ProjectScreen() {
  const navigate = useNavigate();
  const { skillId } = useParams();
  const project = PROJECT_DATA[skillId];

  const [checkedItems, setCheckedItems] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const completedCount = useMemo(
    () => Object.values(checkedItems).filter(Boolean).length,
    [checkedItems],
  );

  if (!project) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-[#CED5D5] font-sans">
        <NavBar />
        <main className="px-6 md:px-12 py-12">
          <div className="max-w-4xl mx-auto bg-white rounded-xl border border-gray-200 p-8">
            <h1 className="text-xl font-bold text-[#214F3C]">
              Proyek tidak ditemukan
            </h1>
            <p className="text-sm text-[#6C7470] mt-2">
              Data proyek untuk keterampilan ini belum tersedia.
            </p>
            <button
              type="button"
              onClick={() => navigate("/katalog-skill")}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#214F3C] hover:text-[#B28A43]"
            >
              <ArrowLeft size={16} /> Kembali ke katalog
            </button>
          </div>
        </main>
      </div>
    );
  }

  const allChecked = project.checklist.every(
    (item) => checkedItems[item.id],
  );

  const handleChecklistChange = (id, checked) => {
    setCheckedItems((prev) => ({ ...prev, [id]: checked }));
    setSubmitted(false);
  };

  return (
    <div className="w-full min-h-screen font-sans text-[#1E2923] bg-linear-41 from-white to-[#CED5D5]">
      <NavBar />

      <main className="w-full mx-auto px-5 md:px-8 lg:px-11 pt-7 pb-14">
        <div className="max-w-362.5 mx-auto">
          <button
            type="button"
            onClick={() => navigate(`/roadmap/${skillId}`)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#214F3C] hover:text-[#B28A43] transition-colors"
          >
            <ArrowLeft size={17} />
            Kembali ke roadmap
          </button>

          <header className="mt-7 mb-7">
            <p className="text-[11px] md:text-xs font-bold tracking-wide text-[#B28A43]">
              {project.skillName} · {project.stageLabel}
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-[#214F3C] tracking-tight mt-2">
              {project.title}
            </h1>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.95fr] gap-5 lg:gap-6 items-start">
            {/* Kolom kiri: brief dan bahan proyek */}
            <section className="bg-white rounded-xl border border-[#E3E9E5] shadow-[0_5px_16px_rgba(0,0,0,0.07)] p-6 md:p-7 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#1E2923]">
                  {project.briefTitle}
                </h2>
                <p className="text-sm text-[#68766F] leading-relaxed mt-3">
                  {project.brief}
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#1E2923] mb-3">
                  {project.materialsTitle}
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#26342D] leading-relaxed">
                  {project.materials.map((material, index) => (
                    <li key={`${project.skillId}-material-${index}`}>
                      {material}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg bg-[#F2F6F3] p-4">
                <p className="text-[10px] font-bold tracking-wide text-[#B28A43] uppercase">
                  {project.download.eyebrow}
                </p>
                <h3 className="text-sm font-semibold text-[#26342D] mt-1">
                  {project.download.title}
                </h3>
                <p className="text-sm text-[#68766F] leading-relaxed mt-1">
                  {project.download.description}
                </p>
                <a
                  href={project.download.url}
                  download={project.download.fileName}
                  className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#C9D8CF] bg-white px-4 py-2 text-sm font-semibold text-[#216A4C] hover:bg-[#F8FBF9] hover:border-[#8DAF9B] transition-colors"
                >
                  <Download size={16} />
                  {project.download.buttonLabel}
                </a>
              </div>

              <div className="rounded-r-lg border-l-[3px] border-[#C79D45] bg-[#FBF7E9] px-4 py-3.5">
                <h3 className="text-sm font-semibold text-[#26342D]">
                  {project.outputTitle}
                </h3>
                <p className="text-sm text-[#68766F] leading-relaxed mt-1">
                  {project.output}
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#1E2923] mb-3">
                  {project.rubricTitle}
                </h3>
                <ul className="space-y-3">
                  {project.rubric.map((item) => (
                    <li key={item.id} className="text-sm text-[#26342D]">
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-medium">{item.title}</span>
                        <span className="shrink-0 font-semibold text-[#214F3C] tabular-nums">
                          {item.weight}%
                        </span>
                      </div>
                      <p className="text-xs text-[#68766F] leading-relaxed mt-1">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="text-xs font-semibold text-[#214F3C] mt-4 pt-3 border-t border-[#E5EAE6] text-right">
                  Total bobot: {project.rubric.reduce((sum, item) => sum + item.weight, 0)}%
                </p>
              </div>
            </section>

            {/* Kolom kanan: checklist pengerjaan */}
            <aside className="bg-white rounded-xl border border-[#E3E9E5] shadow-[0_5px_16px_rgba(0,0,0,0.07)] p-6 md:p-7 lg:sticky lg:top-6">
              <p className="text-[10px] font-bold tracking-wide text-[#B28A43] uppercase">
                HASIL AKHIR
              </p>
              <div className="flex items-center justify-between gap-3 mt-1">
                <h2 className="text-xl font-bold text-[#1E2923]">
                  {project.checklistTitle}
                </h2>
                <span className="text-xs font-semibold text-[#68766F] tabular-nums">
                  {completedCount}/{project.checklist.length}
                </span>
              </div>

              <div className="h-1.5 rounded-full bg-[#E8EEE9] overflow-hidden mt-3 mb-4">
                <div
                  className="h-full rounded-full bg-[#216A4C] transition-all duration-300"
                  style={{
                    width: `${(completedCount / project.checklist.length) * 100}%`,
                  }}
                />
              </div>

              <div className="divide-y divide-[#E5EAE6]">
                {project.checklist.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-start gap-3 py-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checkedItems[item.id])}
                      onChange={(event) =>
                        handleChecklistChange(item.id, event.target.checked)
                      }
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#216A4C] cursor-pointer"
                    />
                    <span
                      className={`text-xs leading-relaxed ${
                        checkedItems[item.id]
                          ? "text-[#849189] line-through"
                          : "text-[#68766F]"
                      }`}
                    >
                      {item.text}
                    </span>
                  </label>
                ))}
              </div>

              <button
                type="button"
                disabled={!allChecked || submitted}
                onClick={() => setSubmitted(true)}
                className="w-full sm:w-auto min-w-52.5 mt-4 min-h-10 rounded-lg px-5 py-2 text-sm font-semibold text-white bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] shadow-sm transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitted ? "Proyek selesai ditandai" : "Tandai proyek selesai"}
              </button>

              {submitted && (
                <p className="text-xs text-[#216A4C] mt-3" role="status">
                  Checklist proyek telah lengkap. Status ini saat ini hanya tersimpan selama halaman terbuka dan belum disimpan ke Supabase.
                </p>
              )}
              {!allChecked && (
                <p className="text-[11px] text-[#849189] mt-3">
                  Selesaikan seluruh checklist untuk mengaktifkan tombol.
                </p>
              )}
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ProjectScreen;