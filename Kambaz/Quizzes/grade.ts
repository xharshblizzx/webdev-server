// Checks one answer against a question. Fill in the blank ignores case and spaces at the ends.
export function isCorrect(question, answer) {
  if (answer === undefined || answer === null || answer === "") return false;
  switch (question.type) {
    case "TRUE_FALSE":
      return String(answer) === String(question.correctBoolean);
    case "FILL_IN_BLANK":
      return (question.blanks || []).some(
        (blank) => blank.trim().toLowerCase() === String(answer).trim().toLowerCase(),
      );
    default:
      return answer === question.correctChoice;
  }
}

export function gradeAttempt(quiz, answers) {
  let score = 0;
  const results = (quiz.questions || []).map((question) => {
    const correct = isCorrect(question, answers[question._id]);
    if (correct) score += Number(question.points) || 0;
    return { question: question._id, answer: answers[question._id] ?? "", correct };
  });
  return { score, results };
}
