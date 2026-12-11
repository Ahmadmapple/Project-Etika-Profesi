const STORAGE_KEY = "maxskills_frontend_quiz_v1";

const DEFAULT_STATE = {
  completedSteps: {},
  quizResults: {},
};

export function loadQuizState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      completedSteps: parsed.completedSteps || {},
      quizResults: parsed.quizResults || {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveQuizResult(skillId, quizId, result) {
  const current = loadQuizState();
  const prevBest = current.quizResults[quizId]?.bestScore ?? 0;
  const bestScore = Math.max(prevBest, result.scorePercent);

  const prevDone = current.completedSteps[skillId] || [];
  const nextDone =
    result.passed && !prevDone.includes(quizId)
      ? [...prevDone, quizId]
      : prevDone;

  const updated = {
    completedSteps: {
      ...current.completedSteps,
      [skillId]: nextDone,
    },
    quizResults: {
      ...current.quizResults,
      [quizId]: {
        ...result,
        bestScore,
        updatedAt: new Date().toISOString(),
      },
    },
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }

  return updated;
}