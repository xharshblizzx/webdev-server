import mongoose from "mongoose";
// questions keep their own shape per type, so they are stored as plain objects
export const quizSchema = new mongoose.Schema(
  {
    _id: String,
    course: { type: String, ref: "CourseModel" },
    title: String,
    description: String,
    quizType: String,
    assignmentGroup: String,
    shuffleAnswers: Boolean,
    timeLimit: Number,
    multipleAttempts: Boolean,
    howManyAttempts: Number,
    showCorrectAnswers: String,
    accessCode: String,
    oneQuestionAtATime: Boolean,
    webcamRequired: Boolean,
    lockQuestionsAfterAnswering: Boolean,
    dueDate: String,
    availableDate: String,
    untilDate: String,
    published: Boolean,
    questions: [mongoose.Schema.Types.Mixed],
  },
  { collection: "quizzes", minimize: false },
);
export const attemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: { type: String, ref: "QuizModel" },
    user: { type: String, ref: "UserModel" },
    answers: mongoose.Schema.Types.Mixed,
    results: [mongoose.Schema.Types.Mixed],
    score: Number,
    number: Number,
    submittedAt: String,
  },
  { collection: "quizAttempts", minimize: false },
);
