import mongoose from "mongoose";
const todoSchema = new mongoose.Schema(
  {
    _id: String,
    title: { type: String, required: true },
    description: String,
    completed: { type: Boolean, default: false },
  },
  { collection: "todos" },
);
const model = mongoose.model("TodoModel", todoSchema);
export default model;
