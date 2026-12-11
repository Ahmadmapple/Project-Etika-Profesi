import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  ChevronDown,
  BookOpen,
  Clock,
} from "lucide-react";

import NavBar from "../components/navbar";
import { ROADMAP_BY_SKILL } from "../data/roadmapData";
import { buildQuizSession, getQuizMeta } from "../data/quizData";
import { loadQuizState, saveQuizResult } from "../utils/quizStorage";

// ==========================================
// HELPER: MENGHITUNG MATERI YANG PERLU DIULANG
// ==========================================

function getWeakMaterialResult(result, skillData) {
  const wrongItems =
    result?.reviewItems?.filter((item) => !item.isCorrect) || [];

  const groupedMaterials = new Map();
  const mappedQuestionIds = new Set();

  const steps = skillData?.steps ?? [];

  wrongItems.forEach((item) => {
    // Mendukung satu atau beberapa materi terkait
    const relatedIds = [
      ...(Array.isArray(item.relatedStepIds) ? item.relatedStepIds : []),
      ...(item.relatedStepId ? [item.relatedStepId] : []),
    ];

    const uniqueRelatedIds = [...new Set(relatedIds)];

    uniqueRelatedIds.forEach((stepId) => {
      const step = steps.find((item) => item.id === stepId);

      // Hanya tahap materi biasa yang ditampilkan
      if (!step || step.isQuiz || step.isFinal) return;

      mappedQuestionIds.add(item.questionId);

      if (!groupedMaterials.has(stepId)) {
        groupedMaterials.set(stepId, {
          stepId,
          label: step.label,
          title: step.title,
          wrongCount: 0,
        });
      }

      groupedMaterials.get(stepId).wrongCount += 1;
    });
  });

  // Mengikuti urutan tahap pada roadmap
  const materials = steps
    .filter((step) => groupedMaterials.has(step.id))
    .map((step) => groupedMaterials.get(step.id));

  return {
    materials,
    unmappedCount: wrongItems.filter(
      (item) => !mappedQuestionIds.has(item.questionId),
    ).length,
    totalWrong: wrongItems.length,
  };
}

// ==========================================
// KOMPONEN UTAMA
// ==========================================

function QuizScreen() {
  const { skillId, quizId } = useParams();
  const resolvedQuizId = quizId || `${skillId}-03`;

  return (
    <QuizContent
      key={`${skillId}-${resolvedQuizId}`}
      skillId={skillId}
      resolvedQuizId={resolvedQuizId}
    />
  );
}

// ==========================================
// KONTEN KUIS
// ==========================================

function QuizContent({ skillId, resolvedQuizId }) {
  const navigate = useNavigate();

  const skillData = ROADMAP_BY_SKILL[skillId];
  const meta = getQuizMeta(resolvedQuizId) || {};

  const totalSessionQuestions = Number(meta.questionCount) || 15;
  const passScore = meta.passScore ?? 80;
  const durationMinutes = Number(meta.durationMinutes) || 15;
  const durationSeconds = durationMinutes * 60;

  // ==========================================
  // INITIAL RESULT
  // ==========================================

  const [savedResult] = useState(() => {
    const state = loadQuizState();
    return state.quizResults?.[resolvedQuizId] || null;
  });

  // ==========================================
  // STATE KUIS
  // ==========================================

  const [phase, setPhase] = useState(savedResult ? "after" : "before");

  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(savedResult);

  const [timeLeft, setTimeLeft] = useState(durationSeconds);

  const [showReview, setShowReview] = useState(false);
  const [showWeakMaterials, setShowWeakMaterials] = useState(false);

  // Mencegah pengumpulan jawaban lebih dari satu kali
  const hasSubmittedRef = useRef(false);

  // Ref untuk fungsi submit terbaru
  const submitQuizRef = useRef(null);

  // ==========================================
  // MATERI YANG PERLU DIPELAJARI KEMBALI
  // ==========================================

  const weakMaterialResult = getWeakMaterialResult(result, skillData);

  // ==========================================
  // MEMULAI KUIS
  // ==========================================

  const handleStartQuiz = () => {
    const sessionQuestions = buildQuizSession(
      resolvedQuizId,
      totalSessionQuestions,
    );

    if (!sessionQuestions.length) return;

    setQuestions(sessionQuestions);
    setCurrentIdx(0);
    setAnswers({});
    setShowReview(false);
    setShowWeakMaterials(false);
    setTimeLeft(durationSeconds);

    hasSubmittedRef.current = false;

    setPhase("active");
  };

  // ==========================================
  // MEMILIH JAWABAN
  // ==========================================

  const handleSelectOption = (questionId, optionIdx) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  // ==========================================
  // MENGUMPULKAN KUIS
  // ==========================================

  const handleSubmitQuiz = () => {
    if (hasSubmittedRef.current || !questions.length) return;

    hasSubmittedRef.current = true;

    const total = questions.length;
    let correctCount = 0;

    const reviewItems = questions.map((item, idx) => {
      const selectedIndex =
        typeof answers[item.id] === "number" ? answers[item.id] : null;

      const isCorrect = selectedIndex === item.answerIndex;

      if (isCorrect) correctCount += 1;

      return {
        number: idx + 1,
        questionId: item.id,
        question: item.question,
        options: item.options,
        selectedIndex,
        answerIndex: item.answerIndex,
        isCorrect,
        explanation: item.explanation,

        // Pemetaan soal ke materi roadmap
        relatedStepId: item.relatedStepId || null,
        relatedStepIds: item.relatedStepIds || [],
      };
    });

    const scorePercent = Math.round((correctCount / total) * 100);

    const passed = scorePercent >= passScore;

    const payload = {
      quizId: resolvedQuizId,
      correctCount,
      totalQuestions: total,
      scorePercent,
      passed,
      bestScore: Math.max(result?.bestScore || 0, scorePercent),
      reviewItems,
    };

    const nextState = saveQuizResult(skillId, resolvedQuizId, payload);

    const updatedSaved = nextState.quizResults?.[resolvedQuizId] || payload;

    setResult(updatedSaved);
    setShowReview(false);
    setShowWeakMaterials(false);
    setPhase("after");
  };

  // ==========================================
  // REF: UPDATE FUNGSI SUBMIT
  // ==========================================

  useEffect(() => {
    submitQuizRef.current = handleSubmitQuiz;
  });

  // ==========================================
  // TIMER KUIS
  // ==========================================

  // Interval timer berjalan selama kuis aktif.
  // Tidak bergantung pada timeLeft agar tidak ter-reset
  // setiap kali jawaban pengguna berubah.

  useEffect(() => {
    if (phase !== "active") return;

    const timerId = window.setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [phase]);

  // Otomatis mengumpulkan jawaban ketika waktu habis.
  // Pemanggilan ref dilakukan di dalam effect, bukan render.

  useEffect(() => {
    if (phase === "active" && timeLeft <= 0) {
      submitQuizRef.current?.();
    }
  }, [phase, timeLeft]);

  // ==========================================
  // FORMAT TIMER
  // ==========================================

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(
      2,
      "0",
    )}`;
  };

  // ==========================================
  // NAVIGASI MATERI YANG KURANG
  // ==========================================

  const handleReviewMaterial = (stepId) => {
    navigate(`/roadmap/${skillId}/${stepId}`);
  };

  const handleStudyAgain = () => {
    if (weakMaterialResult.materials.length > 0) {
      handleReviewMaterial(weakMaterialResult.materials[0].stepId);
      return;
    }

    if (weakMaterialResult.unmappedCount > 0) {
      setShowWeakMaterials(true);
      return;
    }

    navigate(`/roadmap/${skillId}`);
  };

  // ==========================================
  // DATA KUIS AKTIF
  // ==========================================

  const activeQuestion = questions[currentIdx] || null;
  const answeredCount = Object.keys(answers).length;

  const progressPercent = questions.length
    ? (answeredCount / questions.length) * 100
    : 0;

  const resultItems = result?.reviewItems || [];

  const pageSubtitle =
    phase === "before"
      ? meta.subtitle || ""
      : phase === "active"
        ? "Jawab setiap pertanyaan sebelum waktu habis."
        : "Lihat nilai dan lihat kembali jawabanmu.";

  const studyAgainLabel =
    weakMaterialResult.materials.length > 0
      ? "Pelajari materi lagi"
      : weakMaterialResult.unmappedCount > 0
        ? "Lihat materi yang perlu dipelajari"
        : result?.passed
          ? "Kembali ke roadmap"
          : "Pelajari materi lagi";

  // ==========================================
  // VALIDASI SKILL
  // Diletakkan setelah seluruh deklarasi hooks.
  // ==========================================

  if (!skillData) {
    return <Navigate to="/katalog-skill" replace />;
  }

  // ==========================================
  // TAMPILAN
  // ==========================================

  return (
    <div className="min-h-screen w-full bg-linear-41 from-white to-gray-300 font-sans text-[#1E2923]">
      <NavBar />

      <main className="mx-auto w-full px-6 md:px-12 pt-8 pb-12">
        {/* HEADER DAN NAVIGASI */}
        <button
          type="button"
          onClick={() => navigate(`/roadmap/${skillId}`)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#214F3C] hover:text-[#C79D45] transition-colors cursor-pointer"
        >
          <ArrowLeft size={17} />
          {phase === "active" ? "Keluar dari kuis" : "Kembali ke roadmap"}
        </button>

        <section className="mt-8 mb-7">
          <p className="text-xs font-semibold tracking-wide text-[#B58B35]">
            {skillData.title} · {meta.stageLabel || "Kuis Evaluasi"}
            {phase === "after" ? " · Hasil kuis" : ""}
            {phase === "active" ? " · Kuis Evaluasi" : ""}
          </p>

          <h1 className="mt-2 text-2xl md:text-4xl font-bold leading-tight text-[#214F3C]">
            {meta.title || "Kuis Evaluasi"}
          </h1>

          <p className="mt-3 text-sm md:text-base text-[#6C7470]">
            {pageSubtitle}
          </p>
        </section>

        {/* ====================================
            TAHAP 1: SEBELUM KUIS
        ==================================== */}

        {phase === "before" && (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,0.92fr)] gap-6 items-start">
            {/* KOLOM KIRI */}
            <section className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)] min-h-82.5">
              <h2 className="text-xl font-semibold text-[#1E2923]">
                Sebelum mulai
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#6C7470]">
                {meta.description ||
                  "Kuis ini digunakan untuk menguji pemahamanmu terhadap materi pada tahapan sebelumnya. Pastikan kamu telah mempelajari seluruh materi sebelum memulai."}
              </p>

              <ul className="mt-5 space-y-3 text-sm text-[#26342D] leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#216A4C] shrink-0" />
                  <span>
                    Kamu bisa berpindah soal dan mengubah jawaban sebelum
                    dikumpulkan.
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#216A4C] shrink-0" />
                  <span>
                    Jawaban akan dikumpulkan otomatis ketika waktu pengerjaan
                    habis.
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#216A4C] shrink-0" />
                  <span>
                    Nilai minimum untuk lulus adalah{" "}
                    <strong>{passScore}/100</strong>. Kamu perlu mencapai nilai
                    tersebut untuk membuka tahap berikutnya.
                  </span>
                </li>
              </ul>
            </section>

            {/* KOLOM KANAN */}
            <aside className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)]">
              <p className="text-[11px] font-semibold tracking-widest text-[#B58B35]">
                INFORMASI KUIS
              </p>

              <h2 className="mt-2 text-xl font-semibold text-[#1E2923]">
                Ringkasan kuis
              </h2>

              <p className="mt-4 text-sm text-[#6C7470] leading-6">
                {meta.summaryText ||
                  `${totalSessionQuestions} soal pilihan ganda`}
              </p>

              <div className="mt-4 divide-y divide-[#E5EAE6] border-y border-[#E5EAE6] text-sm">
                <div className="py-3 flex items-center justify-between gap-3">
                  <span className="text-[#6C7470]">Durasi</span>
                  <strong className="text-[#214F3C]">
                    {durationMinutes} menit
                  </strong>
                </div>

                <div className="py-3 flex items-center justify-between gap-3">
                  <span className="text-[#6C7470]">Nilai minimum</span>
                  <strong className="text-[#214F3C]">{passScore} / 100</strong>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartQuiz}
                className="mt-5 w-full min-h-11 rounded-lg bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
              >
                Mulai kuis
                <ArrowRight size={15} className="inline ml-1" />
              </button>
            </aside>
          </div>
        )}

        {/* ====================================
            TAHAP 2: SAAT KUIS
        ==================================== */}

        {phase === "active" && activeQuestion && (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,0.92fr)] gap-6 items-start">
            {/* KOLOM KIRI: PERTANYAAN */}
            <section className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)] min-h-97.5">
              <div className="flex items-center justify-between gap-3 text-xs text-[#6C7470]">
                <span>
                  Pertanyaan {currentIdx + 1} dari {questions.length}
                </span>

                <strong className="text-[#214F3C]">
                  {answeredCount} terjawab
                </strong>
              </div>

              <div className="mt-3 w-full h-1.5 bg-[#E5ECE7] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#216A4C] rounded-full transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <h2 className="mt-7 text-lg md:text-2xl font-semibold text-[#1E2923] leading-snug">
                {activeQuestion.question}
              </h2>

              <div className="mt-6 space-y-3">
                {activeQuestion.options.map((opt, idx) => {
                  const selected = answers[activeQuestion.id] === idx;

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(activeQuestion.id, idx)}
                      className={`w-full min-h-12 text-left px-3 py-3 rounded-lg border text-sm flex items-start gap-3 transition-colors cursor-pointer ${
                        selected
                          ? "border-[#216A4C] bg-[#ECF6F0] font-semibold text-[#214F3C] ring-1 ring-[#216A4C]"
                          : "border-[#DCE5DF] bg-white hover:border-[#8DB49E] text-[#1E2923]"
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-md text-xs font-bold flex items-center justify-center shrink-0 ${
                          selected
                            ? "bg-[#216A4C] text-white"
                            : "bg-[#EEF5F0] text-[#214F3C]"
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>

                      <span className="leading-relaxed pt-1">{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-[#EEF2F0]">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  className="px-4 py-2.5 rounded-lg border border-[#DCE5DF] text-xs sm:text-sm font-semibold text-[#214F3C] hover:bg-[#F5F8F6] disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  <ArrowLeft size={14} className="inline mr-1" />
                  Sebelumnya
                </button>

                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIdx((prev) =>
                        Math.min(questions.length - 1, prev + 1),
                      )
                    }
                    className="px-5 py-2.5 rounded-lg bg-[#C79D45] hover:bg-[#B28A37] text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
                  >
                    Selanjutnya
                    <ArrowRight size={14} className="inline ml-1" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmitQuiz}
                    className="px-5 py-2.5 rounded-lg bg-[#C79D45] hover:bg-[#B28A37] text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
                  >
                    Selesai kuis
                    <CheckCircle2 size={14} className="inline ml-1" />
                  </button>
                )}
              </div>
            </section>

            {/* KOLOM KANAN: NAVIGASI SOAL */}
            <aside className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)] min-h-80">
              <p className="text-[11px] font-semibold tracking-widest text-[#B58B35]">
                NAVIGASI SOAL
              </p>

              <h2 className="mt-2 text-xl font-semibold text-[#1E2923]">
                Daftar pertanyaan
              </h2>

              <div className="mt-4 rounded-lg bg-[#F2F6F3] px-3 py-3 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-[#214F3C]">
                  <Clock size={15} />
                  Sisa waktu
                </span>

                <strong
                  className={`tabular-nums ${
                    timeLeft <= 60 ? "text-red-600" : "text-[#214F3C]"
                  }`}
                >
                  {formatTime(timeLeft)}
                </strong>
              </div>

              <div className="mt-4 grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
                {questions.map((item, idx) => {
                  const isAnswered = typeof answers[item.id] === "number";

                  const isCurrent = idx === currentIdx;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-10 rounded-lg text-xs font-bold border transition cursor-pointer ${
                        isCurrent
                          ? "bg-[#214F3C] text-white border-[#214F3C]"
                          : isAnswered
                            ? "bg-[#E5F1E9] text-[#216A4C] border-[#B7D5C4]"
                            : "bg-white text-[#65766C] border-[#DCE5DF] hover:border-[#8DB49E]"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 mt-4 border-t border-[#EEF2F0] space-y-2 text-[11px] text-[#65766C]">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-[#214F3C]" />
                  Soal aktif
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-[#E5F1E9] border border-[#B7D5C4]" />
                  Sudah dijawab
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-white border border-[#DCE5DF]" />
                  Belum dijawab
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="mt-5 w-full py-3 px-4 rounded-lg bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] text-white text-sm font-semibold transition cursor-pointer"
              >
                Kumpulkan jawaban
              </button>
            </aside>
          </div>
        )}

        {/* ====================================
            TAHAP 3: HASIL KUIS
        ==================================== */}

        {phase === "after" && result && (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,0.92fr)] gap-6 items-start">
            {/* KOLOM KIRI: HASIL DAN PEMBAHASAN */}
            <section className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)]">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold ${
                  result.passed
                    ? "bg-[#DDF2E4] text-[#28714D]"
                    : "bg-[#FFE1E1] text-[#C43C3C]"
                }`}
              >
                {result.passed ? "Lulus" : "Belum lulus"}
              </span>

              <h2 className="mt-4 text-xl md:text-2xl font-semibold text-[#1E2923]">
                {result.passed
                  ? "Selamat, kamu berhasil!"
                  : "Kamu bisa mencoba lagi"}
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#6C7470]">
                {result.passed
                  ? "Kamu sudah mencapai nilai minimum. Kamu dapat meninjau kembali jawaban dan materi untuk memperkuat pemahaman."
                  : "Tinjau pembahasan jawaban yang kurang tepat atau pelajari kembali materi yang masih perlu kamu kuasai."}
              </p>

              {/* TOMBOL HASIL */}
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleStartQuiz}
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-lg border border-[#CAD9D0] text-[#216A4C] hover:bg-[#F5F8F6] text-sm font-semibold transition cursor-pointer"
                >
                  <RotateCcw size={15} />
                  Ulangi kuis
                </button>

                <button
                  type="button"
                  onClick={handleStudyAgain}
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-lg bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] text-white text-sm font-semibold shadow-sm transition cursor-pointer"
                >
                  {studyAgainLabel}
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="mt-5 pt-5 border-t border-[#E5EAE6] space-y-3">
                {/* DROPDOWN: LIHAT JAWABAN */}
                <div>
                  <button
                    type="button"
                    onClick={() => setShowReview((prev) => !prev)}
                    aria-expanded={showReview}
                    className="w-full flex items-center justify-between gap-3 text-left py-1 text-sm font-semibold text-[#216A4C] hover:text-[#B58B35] transition"
                  >
                    <span className="flex items-center gap-2">
                      <span>{showReview ? "▾" : "▸"}</span>
                      Lihat jawaban ({resultItems.length} soal)
                    </span>

                    <ChevronDown
                      size={17}
                      className={`transition-transform ${
                        showReview ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {showReview && (
                    <div className="mt-4 space-y-4">
                      {resultItems.map((item) => (
                        <div
                          key={`${item.questionId}-${item.number}`}
                          className="border-b border-[#E5EAE6] last:border-0 pb-4 last:pb-0 text-sm"
                        >
                          <div className="flex items-start gap-2">
                            <p className="font-medium text-[#26342D] leading-6 flex-1">
                              {item.number}. {item.question}
                            </p>

                            <span
                              className={`shrink-0 text-[10px] font-semibold ${
                                item.isCorrect
                                  ? "text-[#28714D]"
                                  : "text-[#C43C3C]"
                              }`}
                            >
                              {item.isCorrect ? "Benar" : "Salah"}
                            </span>
                          </div>

                          <p className="mt-2 text-[#7A8780] text-xs leading-5">
                            Jawabanmu:{" "}
                            {typeof item.selectedIndex === "number"
                              ? item.options[item.selectedIndex]
                              : "Tidak dijawab"}
                          </p>

                          <p className="mt-1 text-[#28714D] text-xs leading-5 font-medium">
                            Jawaban benar: {item.options[item.answerIndex]}
                          </p>

                          {item.explanation && (
                            <p className="mt-2 text-[#6C7470] text-xs leading-6">
                              {item.explanation}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* DROPDOWN: MATERI YANG PERLU DIPELAJARI */}
                <div className="pt-3 border-t border-[#E5EAE6]">
                  <button
                    type="button"
                    onClick={() => setShowWeakMaterials((prev) => !prev)}
                    aria-expanded={showWeakMaterials}
                    className="w-full flex items-center justify-between gap-3 text-left py-1 text-sm font-semibold text-[#216A4C] hover:text-[#B58B35] transition"
                  >
                    <span className="flex items-center gap-2">
                      <BookOpen size={15} />
                      Materi yang perlu dipelajari kembali
                      {weakMaterialResult.materials.length > 0 && (
                        <span className="text-[10px] rounded-full px-2 py-0.5 bg-[#EEF5F0] text-[#216A4C]">
                          {weakMaterialResult.materials.length}
                        </span>
                      )}
                    </span>

                    <ChevronDown
                      size={17}
                      className={`shrink-0 transition-transform ${
                        showWeakMaterials ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {showWeakMaterials && (
                    <div className="mt-4 space-y-3">
                      {weakMaterialResult.materials.length > 0 ? (
                        weakMaterialResult.materials.map((item) => (
                          <div
                            key={item.stepId}
                            className="rounded-lg border border-[#E2EAE5] bg-[#FAFCFA] p-3"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="text-[10px] font-semibold tracking-wide text-[#B58B35] uppercase">
                                  Tahap {item.label}
                                </p>

                                <h3 className="mt-1 text-sm font-semibold text-[#26342D]">
                                  {item.title}
                                </h3>

                                <p className="mt-1 text-xs text-[#6C7470]">
                                  {item.wrongCount} jawaban kurang tepat
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  handleReviewMaterial(item.stepId)
                                }
                                className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#216A4C] hover:text-[#B58B35] cursor-pointer"
                              >
                                Pelajari
                                <ArrowRight size={13} />
                              </button>
                            </div>
                          </div>
                        ))
                      ) : weakMaterialResult.totalWrong === 0 ? (
                        <p className="text-xs leading-6 text-[#6C7470]">
                          Tidak ada materi yang perlu diulang. Semua jawabanmu
                          sudah benar.
                        </p>
                      ) : (
                        <p className="text-xs leading-6 text-[#6C7470]">
                          Materi belum dapat ditentukan karena soal belum
                          dihubungkan dengan ID tahap pada roadmap. Tambahkan
                          relatedStepId pada data pertanyaan.
                        </p>
                      )}

                      {weakMaterialResult.unmappedCount > 0 &&
                        weakMaterialResult.materials.length > 0 && (
                          <p className="text-[11px] leading-5 text-[#8A948E]">
                            {weakMaterialResult.unmappedCount} soal belum
                            memiliki pemetaan materi.
                          </p>
                        )}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* KOLOM KANAN: NILAI KUIS */}
            <aside className="rounded-xl border border-[#E4E8E5] bg-white p-6 md:p-8 shadow-[0_5px_18px_rgba(0,0,0,0.08)]">
              <h2 className="text-xl font-semibold text-center text-[#1E2923]">
                Nilai kuis
              </h2>

              {/* SCORE RING */}
              <div className="flex justify-center mt-6 mb-8">
                <div
                  className="w-28 h-28 rounded-full p-2.25 flex items-center justify-center"
                  style={{
                    background: `conic-gradient(#C79D45 0deg ${
                      Math.max(0, Math.min(100, result.scorePercent)) * 3.6
                    }deg, #E5EAE6 ${
                      Math.max(0, Math.min(100, result.scorePercent)) * 3.6
                    }deg 360deg)`,
                  }}
                >
                  <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold leading-none text-[#214F3C] tabular-nums">
                      {result.scorePercent}
                    </span>

                    <span className="text-xs text-[#6C7470] mt-1">/ 100</span>
                  </div>
                </div>
              </div>

              {/* INFORMASI NILAI */}
              <div className="border-t border-[#E5EAE6] divide-y divide-[#E5EAE6] text-sm">
                <div className="py-3 flex items-center justify-between gap-3">
                  <span className="text-[#6C7470]">Jawaban benar</span>

                  <strong className="text-[#214F3C]">
                    {result.correctCount} dari {result.totalQuestions}
                  </strong>
                </div>

                <div className="py-3 flex items-center justify-between gap-3">
                  <span className="text-[#6C7470]">Nilai minimum</span>

                  <strong className="text-[#214F3C]">{passScore} / 100</strong>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

export default QuizScreen;
