import express from "express";
import cors from "cors";
import { VercelRequest, VercelResponse } from "@vercel/node";

const app = express();
app.use(cors());
app.use(express.json());

let tasks: string[] = ["Aprender React", "Estudar TypeScript"];

app.get("/api/tasks", (_req, res) => {
  res.json({ tasks });
});

app.post("/api/tasks", (req, res) => {
  const { task } = req.body;
  if (!task) return res.status(400).json({ error: "Tarefa não informada" });

  tasks.push(task);
  res.json({ message: "Tarefa adicionada com sucesso!", tasks });
});

app.delete("/api/tasks", (req, res) => {
  const { task } = req.body;
  if (!task) return res.status(400).json({ error: "Tarefa não informada" });

  tasks = tasks.filter((t) => t !== task);
  res.json({ message: "Tarefa removida com sucesso!", tasks });
});

// Exportando o Express como handler para Vercel
export default app;
