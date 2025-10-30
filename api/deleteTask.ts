import { VercelRequest, VercelResponse } from "@vercel/node";

let tasks: string[] = ["Aprender React", "Estudar TypeScript"];

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method === "POST") {
    const { task } = req.body;
    if (!task) return res.status(400).json({ error: "Tarefa não informada" });
    tasks = tasks.filter((t) => t !== task);
    return res.status(200).json({ message: "Tarefa removida com sucesso!", tasks });
  }

  return res.status(405).json({ error: "Método não permitido" });
}
