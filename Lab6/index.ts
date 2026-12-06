import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
import TodoModel from "./model";

const STATES = ["disconnected", "connected", "connecting", "disconnecting"];

export default function Lab6(app) {
  const status = (req, res) => {
    const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
    const readyState = mongoose.connection.readyState;
    res.json({
      mongo: readyState === 1,
      state: STATES[readyState] ?? "unknown",
      database: mongoose.connection.name,
      DATABASE_CONNECTION_STRING: configured ? "configured" : "not set",
      ...(configured ? {} : { note: "DATABASE_CONNECTION_STRING is not set, using localhost" }),
    });
  };
  const findTodos = async (req, res) => {
    const { completed } = req.query;
    const filter = completed === undefined ? {} : { completed: completed === "true" };
    res.json(await TodoModel.find(filter));
  };
  const findTodoById = async (req, res) => {
    const todo = await TodoModel.findById(req.params.id);
    if (!todo) {
      res.status(404).json({ message: `Unable to find Todo with ID ${req.params.id}` });
      return;
    }
    res.json(todo);
  };
  const createTodo = async (req, res) => {
    const { _id, ...rest } = req.body;
    res.json(await TodoModel.create({ ...rest, _id: uuidv4() }));
  };
  const updateTodo = async (req, res) => {
    const { _id, ...rest } = req.body;
    const todo = await TodoModel.findByIdAndUpdate(req.params.id, { $set: rest }, { new: true });
    if (!todo) {
      res.status(404).json({ message: `Unable to update Todo with ID ${req.params.id}` });
      return;
    }
    res.json(todo);
  };
  const deleteTodo = async (req, res) => {
    const status = await TodoModel.deleteOne({ _id: req.params.id });
    if (status.deletedCount === 0) {
      res.status(404).json({ message: `Unable to delete Todo with ID ${req.params.id}` });
      return;
    }
    res.json(status);
  };
  app.get("/lab6/status", status);
  app.get("/lab6/todos", findTodos);
  app.post("/lab6/todos", createTodo);
  app.get("/lab6/todos/:id", findTodoById);
  app.put("/lab6/todos/:id", updateTodo);
  app.delete("/lab6/todos/:id", deleteTodo);
}
