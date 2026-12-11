import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, RotateCcw } from "lucide-react";
import NavBar from "../components/navbar";
import { ROADMAP_BY_SKILL } from "../data/roadmapData";
import { buildQuizSession, getQuizMeta } from "../data/quizData";
import { loadQuizState, saveQuizResult } from "../utils/quizStorage";

function QuizScreen() {
  const navigate = useNavigate();
  const { skillId, quizId } = useParams();

  const skillData = ROADMAP_BY_SKILL[skillId] || ROADMAP_BY_SKILL.excel;
  const resolvedQuizId = quizId || `${skillId}-03`;
  const meta = getQuizMeta(resolvedQuizId);
  const totalSessionQuestions = meta.questionCount || 15;

  const savedResult = useMemo(() => {
    const state = loadQuizState();
    return state.quizResults?.[resolvedQuizId] || null;
  }, [resolvedQuizId]);

  const [phase, setPhase] = useState("before"); // "before" | "active" | "after"
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(savedResult);
  const [showReview, setShowReview] = useState(false);

  const handleStartQuiz = () => {
    const sessionQuestions = buildQuizSession(
      resolvedQuizId,
      totalSessionQuestions,
    );
    setQuestions(sessionQuestions);
    setCurrentIdx(0);
    setAnswers({});
    setShowReview(false);
    setPhase("active");
  };

  const handleSelectOption = (questionId, optionIdx) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  const handleSubmitQuiz = () => {
    const total = questions.length || 1;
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
      };
    });

    const scorePercent = Math.round((correctCount / total) * 100);
    const passed = scorePercent >= (meta.passScore || 80);

    const payload = {
      quizId: resolvedQuizId,
      correctCount,
      totalQuestions: total,
      scorePercent,
      passed,
      reviewItems,
    };

    const nextState = saveQuizResult(skillId, resolvedQuizId, payload);
    const updatedSaved = nextState.quizResults?.[resolvedQuizId] || payload;

    setResult(updatedSaved);
    setPhase("after");
  };

  const activeQuestion = questions[currentIdx] || null;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-[#F5F7F6] text-[#1E2923] font-sans">
      <NavBar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Tombol kembali & info tahap */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate(`/roadmap/${skillId}`)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-[#DCE5DF] hover:border-[#216A4C] text-xs sm:text-sm font-semibold text-[#214F3C] shadow-2xs transition cursor-pointer"
          >
            <ArrowLeft size={15} />
            <span>Kembali ke Roadmap</span>
          </button>

          <span className="text-[11px] sm:text-xs font-bold tracking-wider uppercase text-[#65766C]">
            {skillData.title} • {meta.stageLabel}
          </span>
        </div>

        {/* Header judul kuis */}
        <header className="space-y-1.5">
          <h1 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#214F3C] tracking-tight">
            {meta.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#65766C] max-w-3xl leading-relaxed">
            {meta.subtitle}
          </p>
        </header>

        {/* TAHAP 1: SEBELUM KUIS (2 Kolom ala Figma) */}
        {phase === "before" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Kolom kiri: Sebelum mulai */}
            <section className="lg:col-span-7 bg-white rounded-2xl border border-[#E2EAE5] p-6 sm:p-7 shadow-2xs space-y-5">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B28A43]">
                  Panduan Pengerjaan
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-[#214F3C]">
                  Sebelum mulai
                </h2>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-[#4F6157] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#216A4C] shrink-0" />
                  <span>
                    Kuis terdiri dari{" "}
                    <strong className="text-[#1E2923]">
                      {totalSessionQuestions} soal pilihan ganda
                    </strong>{" "}
                    dengan urutan soal serta pilihan jawaban yang diacak pada
                    setiap sesi.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#216A4C] shrink-0" />
                  <span>
                    Kamu dapat berpindah nomor soal kapan saja menggunakan
                    tombol <strong className="text-[#1E2923]">Sebelumnya</strong>
                    , <strong className="text-[#1E2923]">Selanjutnya</strong>,
                    atau panel nomor soal sebelum menekan{" "}
                    <strong className="text-[#1E2923]">Selesai Kuis</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#216A4C] shrink-0" />
                  <span>
                    Batas nilai lulus minimal adalah{" "}
                    <strong className="text-[#1E2923]">
                      {meta.passScore || 80}%
                    </strong>
                    . Progres tahap akan tersimpan otomatis di peramban.
                  </span>
                </li>
              </ul>
            </section>

            {/* Kolom kanan: Ringkasan kuis */}
            <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#E2EAE5] p-6 sm:p-7 shadow-2xs space-y-5">
              <h2 className="text-lg font-bold text-[#214F3C]">
                Ringkasan kuis
              </h2>

              <dl className="divide-y divide-[#EEF2F0] text-xs sm:text-sm">
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#65766C]">Jumlah soal</dt>
                  <dd className="font-bold text-[#1E2923]">
                    {totalSessionQuestions} soal
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#65766C]">Nilai lulus minimal</dt>
                  <dd className="font-bold text-[#216A4C]">
                    {meta.passScore || 80}%
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleStartQuiz}
                className="w-full py-3 px-5 rounded-xl bg-[#216A4C] hover:bg-[#1B573E] text-white text-sm font-semibold shadow-xs transition cursor-pointer"
              >
                Mulai Kuis
              </button>
            </aside>
          </div>
        )}

        {/* TAHAP 2: SAAT KUIS (2 Kolom ala Figma) */}
        {phase === "active" && activeQuestion && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Area utama soal & opsi */}
            <section className="lg:col-span-8 bg-white rounded-2xl border border-[#E2EAE5] p-6 sm:p-7 shadow-2xs space-y-5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#65766C]">
                <span>
                  Soal {currentIdx + 1} dari {questions.length}
                </span>
                <span className="text-[#216A4C]">
                  Terjawab: {answeredCount}/{questions.length}
                </span>
              </div>

              <h2 className="text-base sm:text-lg font-bold text-[#1E2923] leading-snug">
                {activeQuestion.question}
              </h2>

              <div className="space-y-3">
                {activeQuestion.options.map((opt, idx) => {
                  const selected = answers[activeQuestion.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        handleSelectOption(activeQuestion.id, idx)
                      }
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-xs sm:text-sm flex items-start gap-3 transition cursor-pointer ${
                        selected
                          ? "border-[#216A4C] bg-[#ECF6F0] font-semibold text-[#214F3C] ring-1 ring-[#216A4C]"
                          : "border-[#DCE5DF] bg-white hover:border-[#8DB49E] text-[#1E2923]"
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 ${
                          selected
                            ? "bg-[#216A4C] text-white"
                            : "bg-[#F2F6F4] text-[#4F6157]"
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="leading-relaxed pt-0.5">{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#EEF2F0]">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((p) => Math.max(0, p - 1))}
                  className="px-4 py-2.5 rounded-xl border border-[#DCE5DF] hover:bg-[#F5F8F6] text-xs sm:text-sm font-semibold text-[#214F3C] disabled:opacity-40 transition cursor-pointer"
                >
                  Sebelumnya
                </button>

                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIdx((p) =>
                        Math.min(questions.length - 1, p + 1),
                      )
                    }
                    className="px-5 py-2.5 rounded-xl bg-[#216A4C] hover:bg-[#1B573E] text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
                  >
                    Selanjutnya
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmitQuiz}
                    className="px-5 py-2.5 rounded-xl bg-[#C79D45] hover:bg-[#B28A37] text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
                  >
                    Selesai Kuis
                  </button>
                )}
              </div>
            </section>

            {/* Panel samping navigasi nomor soal */}
            <aside className="lg:col-span-4 bg-white rounded-2xl border border-[#E2EAE5] p-5 sm:p-6 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm sm:text-base font-bold text-[#214F3C]">
                  Navigasi Soal
                </h2>
                <span className="text-xs font-semibold text-[#65766C]">
                  {answeredCount}/{questions.length} terjawab
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {questions.map((item, idx) => {
                  const isAnswered = typeof answers[item.id] === "number";
                  const isCurrent = idx === currentIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-9 rounded-lg text-xs font-bold border transition cursor-pointer ${
                        isCurrent
                          ? "bg-[#216A4C] text-white border-[#216A4C]"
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

              <div className="pt-3 border-t border-[#EEF2F0] space-y-2 text-[11px] text-[#65766C]">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-[#216A4C] inline-block" />
                  <span>Soal aktif</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-[#E5F1E9] border border-[#B7D5C4] inline-block" />
                  <span>Sudah terjawab</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-white border border-[#DCE5DF] inline-block" />
                  <span>Belum terjawab</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="w-full py-2.5 px-4 rounded-xl bg-[#C79D45] hover:bg-[#B28A37] text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                Kumpulkan Jawaban
              </button>
            </aside>
          </div>
        )}

        {/* TAHAP 3: SETELAH KUIS */}
        {phase === "after" && result && (
          <section className="bg-white rounded-2xl border border-[#E2EAE5] p-6 sm:p-7 shadow-2xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#EEF2F0]">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B28A43]">
                  {result.passed ? "Lulus Kuis" : "Belum Mencapai Batas Lulus"}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#214F3C]">
                  Nilai: {result.scorePercent} / 100
                </h2>
                <p className="text-xs sm:text-sm text-[#65766C]">
                  Jawaban benar: <strong>{result.correctCount}</strong> dari{" "}
                  <strong>{result.totalQuestions}</strong> soal • Nilai
                  terbaik:{" "}
                  <strong>{result.bestScore ?? result.scorePercent}</strong>
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleStartQuiz}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#216A4C] hover:bg-[#1B573E] text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
                >
                  <RotateCcw size={15} />
                  <span>Coba Lagi</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowReview((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#B7D0C2] hover:bg-[#F5F8F6] text-[#214F3C] text-xs sm:text-sm font-semibold transition cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  <span>
                    {showReview ? "Sembunyikan Jawaban" : "Lihat Jawaban"}
                  </span>
                </button>
              </div>
            </div>

            {showReview && Array.isArray(result.reviewItems) && (
              <div className="space-y-3">
                {result.reviewItems.map((item) => (
                  <div
                    key={`${item.questionId}-${item.number}`}
                    className="p-4 rounded-xl border border-[#E6ECE8] bg-[#FAFBFB] space-y-1.5 text-xs sm:text-sm"
                  >
                    <p className="font-bold text-[#1E2923]">
                      {item.number}. {item.question}{" "}
                      <span
                        className={`ml-1 text-xs font-semibold ${
                          item.isCorrect ? "text-[#216A4C]" : "text-[#B28A43]"
                        }`}
                      >
                        ({item.isCorrect ? "Benar" : "Kurang tepat"})
                      </span>
                    </p>
                    <p className="text-[#65766C]">
                      Jawabanmu:{" "}
                      {typeof item.selectedIndex === "number"
                        ? item.options[item.selectedIndex]
                        : "Tidak dijawab"}
                    </p>
                    <p className="text-[#216A4C] font-medium">
                      Jawaban benar: {item.options[item.answerIndex]}
                    </p>
                    <p className="text-xs text-[#4F6157] leading-relaxed">
                      {item.explanation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default QuizScreen;