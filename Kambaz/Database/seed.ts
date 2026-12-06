import courses from "./courses.json";
import modules from "./modules.json";
import assignments from "./assignments.json";
import users from "./users.json";
import enrollments from "./enrollments.json";
import UserModel from "../Users/model";
import CourseModel from "../Courses/model";
import ModuleModel from "../Modules/model";
import AssignmentModel from "../Assignments/model";
import EnrollmentModel from "../Enrollments/model";

// Fills an empty database with the starter JSON so a new Atlas cluster works right away.
async function seedCollection(model, docs, name) {
  if ((await model.countDocuments()) > 0) return;
  try {
    await model.insertMany(docs, { ordered: false });
  } catch (error) {
    // duplicate usernames in users.json are skipped, everything else still goes in
    console.warn(`Some ${name} were skipped while seeding:`, error.message);
  }
  console.log(`Seeded ${name}`);
}

export default async function seedDatabase() {
  await seedCollection(UserModel, users, "users");
  await seedCollection(CourseModel, courses, "courses");
  await seedCollection(ModuleModel, modules, "modules");
  await seedCollection(AssignmentModel, assignments, "assignments");
  await seedCollection(EnrollmentModel, enrollments, "enrollments");
}
