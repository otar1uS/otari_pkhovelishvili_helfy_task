import express from "express";
import { validateTask } from "../middleware/validate.js";
import {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
} from "../helpers/tasksCRUD.js";
const rt = express.Router();
const notFoundError = (res, action) =>
  res.status(404).json({ error: `cant ${action} - task not found` });

rt.get("/", (_, res) => {
  res.json(getAllTasks());
});

rt.post("/", validateTask, (req, res) => {
  try {
    const newTask = createTask(req.body);
    res.status(201).json(newTask);
  } catch (e) {
    res.status(400).json({ error: e.message || "could not create" });
  }
});

rt.put("/:id", validateTask, (req, res) => {
  const id = Number(req.params.id);
  const result = updateTask(id, req.body);
  if (!result) return notFoundError(res, "update");
  res.json(result);
});

rt.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const removed = deleteTask(id);
  if (!removed) return notFoundError(res, "delete");
  res.json(removed);
});

rt.patch("/:id/toggle", (req, res) => {
  const id = Number(req.params.id);
  const toggled = toggleTask(id);
  if (!toggled) return notFoundError(res, "toggle");
  res.json(toggled);
});

export default rt;
