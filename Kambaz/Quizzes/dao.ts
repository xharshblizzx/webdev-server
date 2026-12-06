import { v4 as uuidv4 } from "uuid";
export default function QuizzesDao(db) {
  const findQuizzesForCourse = (courseId) =>
    db.quizzes.filter((quiz) => quiz.course === courseId);
  const findQuizById = (quizId) =>
    db.quizzes.find((quiz) => quiz._id === quizId);
  const createQuiz = (quiz) => {
    const newQuiz = { ...quiz, _id: uuidv4() };
    db.quizzes = [...db.quizzes, newQuiz];
    return newQuiz;
  };
  const updateQuiz = (quizId, updates) => {
    const quiz = findQuizById(quizId);
    Object.assign(quiz, updates);
    return quiz;
  };
  const deleteQuiz = (quizId) => {
    db.quizzes = db.quizzes.filter((quiz) => quiz._id !== quizId);
    db.attempts = db.attempts.filter((attempt) => attempt.quiz !== quizId);
  };
  const findAttempts = (quizId, userId) =>
    db.attempts.filter((a) => a.quiz === quizId && a.user === userId);
  const createAttempt = (attempt) => {
    const newAttempt = { ...attempt, _id: uuidv4() };
    db.attempts = [...db.attempts, newAttempt];
    return newAttempt;
  };
  return {
    findQuizzesForCourse,
    findQuizById,
    createQuiz,
    updateQuiz,
    deleteQuiz,
    findAttempts,
    createAttempt,
  };
}
