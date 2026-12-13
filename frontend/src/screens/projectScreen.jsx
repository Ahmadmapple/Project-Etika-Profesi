
import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Download, CheckCircle2 } from "lucide-react";

import NavBar from "../components/navbar";
import { useAuthUser } from "../hooks/useAuthUser";
import { supabase } from "../lib/supabase";

import { PROJECT_DATA } from "../data/projectData";
import { ROADMAP_BY_SKILL } from "../data/roadmapData";

function ProjectScreen() {
  const navigate = useNavigate();
  const { skillId } = useParams();

  const { user, loading: authLoading } = useAuthUser();
  const userId = user?.id;

  const project = PROJECT_DATA[skillId];
  const skill = ROADMAP_BY_SKILL[skillId];

  const finalStepIndex =
    skill?.steps.findIndex((step) => step.isFinal) ?? -1;

  const finalStep =
    finalStepIndex >= 0 ? skill.steps[finalStepIndex] : null;

  // ==========================================
  // STATE
  // ==========================================

  const [progressData, setProgressData] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [retryVersion, setRetryVersion] = useState(0);

  const [checkedIds, setCheckedIds] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  // ==========================================
  // MEMUAT PROGRESS DAN VALIDASI AKSES
  // ==========================================

  useEffect(() => {
    if (authLoading || !userId || !project || !skill || !finalStep) {
      return;
    }

    let cancelled = false;

    async function loadProjectProgress() {
      try {
        const quizCodes = skill.steps
          .filter((step) => step.isQuiz && !step.isFinal)
          .map((step) => step.id);

        const [stageResult, quizResult] = await Promise.all([
          supabase
            .from("user_stage_progress")
            .select("stage_code, status, checked_project_items, completed_at")
            .eq("user_id", userId)
            .eq("skill_slug", skillId),

          quizCodes.length > 0
            ? supabase
                .from("quiz_attempts")
                .select("quiz_code")
                .eq("user_id", userId)
                .eq("status", "completed")
                .eq("is_passed", true)
                .in("quiz_code", quizCodes)
            : Promise.resolve({
                data: [],
                error: null,
              }),
        ]);

        if (stageResult.error) throw stageResult.error;
        if (quizResult.error) throw quizResult.error;

        if (cancelled) return;

        const stageRows = stageResult.data || [];

        const passedQuizIds = new Set(
          (quizResult.data || []).map((item) => item.quiz_code),
        );

        const stageStatusMap = new Map(
          stageRows.map((item) => [item.stage_code, item.status]),
        );

        // Pastikan seluruh materi dan kuis sebelumnya selesai.
        const prerequisitesCompleted = skill.steps
          .slice(0, finalStepIndex)
          .every((step) => {
            if (step.isQuiz) {
              return passedQuizIds.has(step.id);
            }

            return stageStatusMap.get(step.id) === "completed";
          });

        if (!prerequisitesCompleted) {
          setProgressData({
            skillId,
            isUnlocked: false,
          });
          return;
        }

        const projectRow = stageRows.find(
          (item) => item.stage_code === finalStep.id,
        );

        const validChecklistIds = new Set(
          project.checklist.map((item) => item.id),
        );

        const savedIds = Array.isArray(projectRow?.checked_project_items)
          ? projectRow.checked_project_items.filter((id) =>
              validChecklistIds.has(id),
            )
          : [];

        setCheckedIds(savedIds);
        setIsCompleted(projectRow?.status === "completed");

        setProgressData({
          skillId,
          isUnlocked: true,
        });

        setLoadError("");
      } catch (error) {
        console.error("Gagal memuat progress proyek mandiri:", error);

        if (!cancelled) {
          setLoadError(
            "Progress proyek mandiri gagal dimuat. Silakan coba lagi.",
          );
        }
      }
    }

    loadProjectProgress();

    return () => {
      cancelled = true;
    };
  }, [
    authLoading,
    userId,
    project,
    skill,
    skillId,
    finalStep,
    finalStepIndex,
    retryVersion,
  ]);

  // ==========================================
  // PROGRESS CHECKLIST
  // ==========================================

  const completedCount = useMemo(
    () => checkedIds.length,
    [checkedIds],
  );

  const allChecked =
    project?.checklist?.length > 0 &&
    project.checklist.every((item) => checkedIds.includes(item.id));

  const progressPercent = project?.checklist?.length
    ? Math.round((completedCount / project.checklist.length) * 100)
    : 0;

  // ==========================================
  // MENYIMPAN CHECKLIST
  // ==========================================

  const handleChecklistChange = async (id, checked) => {
    if (isSaving || isCompleted) return;

    const nextIds = checked
      ? [...new Set([...checkedIds, id])]
      : checkedIds.filter((itemId) => itemId !== id);

    setIsSaving(true);
    setSaveError("");

    try {
      const { error } = await supabase.from("user_stage_progress").upsert(
        {
          user_id: userId,
          skill_slug: skillId,
          stage_code: finalStep.id,
          checked_project_items: nextIds,
          status: "in_progress",
          completed_at: null,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "user_id,skill_slug,stage_code",
        },
      );

      if (error) throw error;

      setCheckedIds(nextIds);
    } catch (error) {
      console.error("Gagal menyimpan checklist:", error);

      setSaveError(
        "Progress checklist gagal disimpan. Periksa koneksi internet dan coba lagi.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  // ==========================================
  // MENYELESAIKAN PROYEK MANDIRI
  // ==========================================

  const handleCompleteProject = async () => {
    if (!allChecked || isSaving || isCompleted) return;

    setIsSaving(true);
    setSaveError("");

    const completionTime = new Date().toISOString();

    try {
      const { error } = await supabase.from("user_stage_progress").upsert(
        {
          user_id: userId,
          skill_slug: skillId,
          stage_code: finalStep.id,
          checked_project_items: project.checklist.map((item) => item.id),
          status: "completed",
          completed_at: completionTime,
          updated_at: completionTime,
        },
        {
          onConflict: "user_id,skill_slug,stage_code",
        },
      );

      if (error) throw error;

      setIsCompleted(true);

      navigate(`/roadmap/${skillId}`, {
        replace: true,
      });
    } catch (error) {
      console.error("Gagal menyelesaikan proyek mandiri:", error);

      setSaveError(
        "Proyek mandiri gagal ditandai selesai. Silakan coba kembali.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  // ==========================================
  // VALIDASI HALAMAN
  // ==========================================

  if (!project || !skill || !finalStep) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-[#CED5D5] font-sans">
        <NavBar />

        <main className="px-6 md:px-12 py-12">
          <div className="max-w-4xl mx-auto bg-white rounded-xl border border-gray-200 p-8">
            <h1 className="text-xl font-bold text-[#214F3C]">
              Proyek mandiri tidak ditemukan
            </h1>

            <p className="text-sm text-[#6C7470] mt-2">
              Data proyek untuk keterampilan ini belum tersedia.
            </p>

            <button
              type="button"
              onClick={() => navigate("/katalog-skill")}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#214F3C] hover:text-[#B28A43]"
            >
              <ArrowLeft size={16} />
              Kembali ke katalog
            </button>
          </div>
        </main>
      </div>
    );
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

  if (loadError) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-[#CED5D5] flex items-center justify-center px-5 font-sans">
        <div className="w-full max-w-md rounded-xl border border-[#E4E8E5] bg-white p-7 text-center">
          <h2 className="text-lg font-bold text-[#214F3C]">
            Gagal memuat proyek mandiri
          </h2>

          <p className="mt-3 text-sm text-[#6C7470]">{loadError}</p>

          <button
            type="button"
            onClick={() => {
              setLoadError("");
              setRetryVersion((prev) => prev + 1);
            }}
            className="mt-5 rounded-lg bg-[#214F3C] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Coba lagi
          </button>
        </div>
      </div>
    );
  }

  if (!progressData || progressData.skillId !== skillId) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-[#CED5D5] flex items-center justify-center font-sans">
        <p className="text-sm text-[#6C7470]">
          Memeriksa akses proyek mandiri...
        </p>
      </div>
    );
  }

  if (!progressData.isUnlocked) {
    return <Navigate to={`/roadmap/${skillId}`} replace />;
  }

  // ==========================================
  // TAMPILAN PROYEK MANDIRI
  // ==========================================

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
              {project.skillName} · PROYEK MANDIRI
            </p>

            <h1 className="text-2xl md:text-3xl font-bold text-[#214F3C] tracking-tight mt-2">
              {project.title}
            </h1>

            <p className="text-sm text-[#68766F] leading-relaxed mt-3 max-w-3xl">
              Saatnya menerapkan keterampilan yang telah kamu pelajari melalui
              proyek mandiri. Kerjakan sesuai kemampuanmu, gunakan checklist
              sebagai panduan, dan simpan hasilnya sebagai bagian dari
              portofolio pribadimu.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.95fr] gap-5 lg:gap-6 items-start">
            {/* KOLOM KIRI */}
            <section className="bg-white rounded-xl border border-[#E3E9E5] shadow-[0_5px_16px_rgba(0,0,0,0.07)] p-6 md:p-7 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#1E2923]">
                  Tentang Proyek
                </h2>

                <p className="text-sm text-[#68766F] leading-relaxed mt-3">
                  {project.brief}
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#1E2923] mb-3">
                  Panduan Pengerjaan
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
                  FILE PENDUKUNG
                </p>

                <h3 className="text-sm font-semibold text-[#26342D] mt-1">
                  {project.download.title}
                </h3>

                <p className="text-sm text-[#68766F] leading-relaxed mt-1">
                  {project.download.description}
                </p>

                <a
                  href={project.download.downloadUrl}
                  download={project.download.fileName}
                  className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#C9D8CF] bg-white px-4 py-2 text-sm font-semibold text-[#216A4C] hover:bg-[#F8FBF9] hover:border-[#8DAF9B] transition-colors cursor-pointer"
                >
                  <Download size={16} />
                  {project.download.buttonLabel}
                </a>
              </div>

              <div className="rounded-r-lg border-l-[3px] border-[#C79D45] bg-[#FBF7E9] px-4 py-3.5">
                <h3 className="text-sm font-semibold text-[#26342D]">
                  Hasil yang Diharapkan
                </h3>

                <p className="text-sm text-[#68766F] leading-relaxed mt-1">
                  {project.output}
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#1E2923] mb-2">
                  Panduan Evaluasi Mandiri
                </h3>

                <p className="text-xs text-[#68766F] leading-relaxed mb-3">
                  Gunakan kriteria berikut untuk meninjau hasil pekerjaanmu
                  sendiri. Bobot hanya berfungsi sebagai panduan untuk
                  menentukan aspek yang perlu diperhatikan, bukan nilai
                  kelulusan.
                </p>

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
                  Total bobot panduan:{" "}
                  {project.rubric.reduce(
                    (sum, item) => sum + item.weight,
                    0,
                  )}
                  %
                </p>
              </div>
            </section>

            {/* KOLOM KANAN */}
            <aside className="bg-white rounded-xl border border-[#E3E9E5] shadow-[0_5px_16px_rgba(0,0,0,0.07)] p-6 md:p-7 lg:sticky lg:top-6">
              <p className="text-[10px] font-bold tracking-wide text-[#B28A43] uppercase">
                PROGRESS PENGERJAAN
              </p>

              <div className="flex items-center justify-between gap-3 mt-1">
                <h2 className="text-xl font-bold text-[#1E2923]">
                  Checklist Proyek
                </h2>

                <span className="text-xs font-semibold text-[#68766F] tabular-nums">
                  {completedCount}/{project.checklist.length}
                </span>
              </div>

              <p className="text-xs text-[#68766F] leading-relaxed mt-2">
                Tandai setiap langkah setelah kamu menyelesaikannya. Checklist
                ini membantumu memantau pengerjaan proyek secara mandiri.
              </p>

              <div className="h-1.5 rounded-full bg-[#E8EEE9] overflow-hidden mt-4 mb-4">
                <div
                  className="h-full rounded-full bg-[#35B86B] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="divide-y divide-[#E5EAE6]">
                {project.checklist.map((item) => (
                  <label
                    key={item.id}
                    className={`flex items-start gap-3 py-3 ${
                      isCompleted || isSaving
                        ? "cursor-not-allowed"
                        : "cursor-pointer"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checkedIds.includes(item.id)}
                      disabled={isCompleted || isSaving}
                      onChange={(event) =>
                        handleChecklistChange(item.id, event.target.checked)
                      }
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#216A4C] cursor-pointer disabled:cursor-not-allowed"
                    />

                    <span
                      className={`text-xs leading-relaxed ${
                        checkedIds.includes(item.id)
                          ? "text-[#849189] line-through"
                          : "text-[#68766F]"
                      }`}
                    >
                      {item.text}
                    </span>
                  </label>
                ))}
              </div>

              {saveError && (
                <div
                  role="alert"
                  className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"
                >
                  {saveError}
                </div>
              )}

              {isCompleted ? (
                <div className="mt-5 rounded-lg border border-[#B7DCC4] bg-[#EEF8F1] p-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-[#28714D]" />

                    <p className="text-sm font-semibold text-[#28714D]">
                      Proyek mandiri selesai!
                    </p>
                  </div>

                  <p className="text-xs text-[#527B61] leading-relaxed mt-2">
                    Kamu telah menyelesaikan seluruh langkah proyek ini.
                    Simpan hasil karyamu untuk portofolio pribadi.
                  </p>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={!allChecked || isSaving}
                    onClick={handleCompleteProject}
                    className="w-full mt-4 min-h-10 rounded-lg px-5 py-2 text-sm font-semibold text-white bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] shadow-sm transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSaving ? "Menyimpan progress..." : "Selesaikan Proyek Mandiri"}
                  </button>

                  {!allChecked && (
                    <p className="text-[11px] text-[#849189] mt-3">
                      Tandai seluruh checklist setelah menyelesaikan setiap
                      langkah untuk menandai proyek ini selesai.
                    </p>
                  )}
                </>
              )}
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ProjectScreen;
