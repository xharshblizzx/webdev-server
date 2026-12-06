import { v4 as uuidv4 } from "uuid";
import model from "./model";
export default function CoursesDao() {
  const findAllCourses = () => model.find();
  const findCourseById = (courseId) => model.findById(courseId);
  const createCourse = (course) => {
    const { _id, ...rest } = course;
    return model.create({ ...rest, _id: uuidv4() });
  };
  const deleteCourse = (courseId) => model.deleteOne({ _id: courseId });
  const updateCourse = (courseId, courseUpdates) => {
    const { _id, ...rest } = courseUpdates;
    return model.findByIdAndUpdate(courseId, { $set: rest }, { new: true });
  };
  return { findAllCourses, findCourseById, createCourse, deleteCourse, updateCourse };
}
