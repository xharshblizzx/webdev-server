import QuizzesDao from "./dao";
import { gradeAttempt } from "./grade";
export default function QuizRoutes(app) {
  const dao = QuizzesDao();
  const isFaculty = (req) => {
    const role = req.session["currentUser"]?.role;
    return role === "FACULTY" || role === "ADMIN";
  };
  const findQuizzesForCourse = async (req, res) => {
    let quizzes = await dao.findQuizzesForCourse(req.params.courseId);
    if (!isFaculty(req)) {
      quizzes = quizzes.filter((quiz) => quiz.published);
    }
    res.json(quizzes);
  };
  const findQuizById = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    res.json(quiz);
  };
  const createQuizForCourse = async (req, res) => {
    if (!isFaculty(req)) {
      res.status(403).json({ message: "Only faculty can create quizzes" });
      return;
    }
    const quiz = await dao.createQuiz({ ...req.body, course: req.params.courseId });
    res.json(quiz);
  };
  const updateQuiz = async (req, res) => {
    if (!isFaculty(req)) {
      res.status(403).json({ message: "Only faculty can edit quizzes" });
      return;
    }
    res.json(await dao.updateQuiz(req.params.quizId, req.body));
  };
  const deleteQuiz = async (req, res) => {
    if (!isFaculty(req)) {
      res.status(403).json({ message: "Only faculty can delete quizzes" });
      return;
    }
    await dao.deleteQuiz(req.params.quizId);
    res.sendStatus(200);
  };
  const findMyAttempts = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await dao.findAttempts(req.params.quizId, currentUser._id);
    res.json({ count: attempts.length, last: attempts[attempts.length - 1] ?? null });
  };
  const submitAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    const allowed = quiz.multipleAttempts ? Number(quiz.howManyAttempts) || 1 : 1;
    const previous = await dao.findAttempts(quiz._id, currentUser._id);
    if (previous.length >= allowed) {
      res.status(400).json({ message: "No attempts left for this quiz" });
      return;
    }
    const { score, results } = gradeAttempt(quiz, req.body.answers || {});
    const attempt = await dao.createAttempt({
      quiz: quiz._id,
      user: currentUser._id,
      answers: req.body.answers || {},
      results,
      score,
      submittedAt: new Date().toISOString(),
      number: previous.length + 1,
    });
    res.json(attempt);
  };
  const previewAttempt = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }
    res.json(gradeAttempt(quiz, req.body.answers || {}));
  };
  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:courseId/quizzes", createQuizForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.put("/api/quizzes/:quizId", updateQuiz);
  app.delete("/api/quizzes/:quizId", deleteQuiz);
  app.get("/api/quizzes/:quizId/attempts/current", findMyAttempts);
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.post("/api/quizzes/:quizId/preview", previewAttempt);
}
