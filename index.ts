import express from "express";
import cors from "cors";



const app = express();

// Middleware
app.use(express.json());
app.use(cors());

let tasks: string[] = ["Aprender React", "Estudar TypeScript"];

// Rotas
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


export default app;
