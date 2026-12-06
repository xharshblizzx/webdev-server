import { v4 as uuidv4 } from "uuid";
import { AttemptModel, QuizModel } from "./model";
export default function QuizzesDao() {
  const findQuizzesForCourse = (courseId) => QuizModel.find({ course: courseId });
  const findQuizById = (quizId) => QuizModel.findById(quizId);
  const createQuiz = (quiz) => {
    const { _id, ...rest } = quiz;
    return QuizModel.create({ ...rest, _id: uuidv4() });
  };
  const updateQuiz = (quizId, updates) => {
    const { _id, ...rest } = updates;
    return QuizModel.findByIdAndUpdate(quizId, { $set: rest }, { new: true });
  };
  const deleteQuiz = async (quizId) => {
    await AttemptModel.deleteMany({ quiz: quizId });
    return QuizModel.deleteOne({ _id: quizId });
  };
  const findAttempts = (quizId, userId) =>
    AttemptModel.find({ quiz: quizId, user: userId }).sort({ number: 1 });
  const createAttempt = (attempt) => AttemptModel.create({ ...attempt, _id: uuidv4() });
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
