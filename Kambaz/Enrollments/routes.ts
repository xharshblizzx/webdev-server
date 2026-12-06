import EnrollmentsDao from "./dao";
export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();
  const resolveUserId = (req, res) => {
    let { userId } = req.params;
    if (userId === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return null;
      }
      userId = currentUser._id;
    }
    return userId;
  };
  const enrollUserInCourse = async (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    const status = await dao.enrollUserInCourse(userId, req.params.courseId);
    res.json(status);
  };
  const unenrollUserFromCourse = async (req, res) => {
    const userId = resolveUserId(req, res);
    if (!userId) return;
    const status = await dao.unenrollUserFromCourse(userId, req.params.courseId);
    res.json(status);
  };
  const findUsersForCourse = async (req, res) => {
    res.json(await dao.findUsersForCourse(req.params.courseId));
  };
  app.post("/api/users/:userId/courses/:courseId", enrollUserInCourse);
  app.delete("/api/users/:userId/courses/:courseId", unenrollUserFromCourse);
  app.get("/api/courses/:courseId/users", findUsersForCourse);
}
