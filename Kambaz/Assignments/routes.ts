import AssignmentsDao from "./dao";
export default function AssignmentRoutes(app) {
  const dao = AssignmentsDao();
  const findAssignmentsForCourse = async (req, res) => {
    res.json(await dao.findAssignmentsForCourse(req.params.courseId));
  };
  const createAssignmentForCourse = async (req, res) => {
    const created = await dao.createAssignment({ ...req.body, course: req.params.courseId });
    res.json(created);
  };
  const updateAssignment = async (req, res) => {
    res.json(await dao.updateAssignment(req.params.assignmentId, req.body));
  };
  const deleteAssignment = async (req, res) => {
    res.json(await dao.deleteAssignment(req.params.assignmentId));
  };
  app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
  app.post("/api/courses/:courseId/assignments", createAssignmentForCourse);
  app.put("/api/assignments/:assignmentId", updateAssignment);
  app.delete("/api/assignments/:assignmentId", deleteAssignment);
}
