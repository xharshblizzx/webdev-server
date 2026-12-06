import mongoose from "mongoose";
import { attemptSchema, quizSchema } from "./schema";
export const QuizModel = mongoose.model("QuizModel", quizSchema);
export const AttemptModel = mongoose.model("AttemptModel", attemptSchema);
