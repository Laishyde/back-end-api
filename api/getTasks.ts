import { VercelRequest, VercelResponse } from "@vercel/node";

// Simulação de banco de dados temporário
const tasks = ["Aprender React", "Estudar TypeScript", "Criar app serverless"];

export default function handler(req: VercelRequest, res: VercelResponse) {
  // 🔹 Libera o CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // 🔹 Trata requisições OPTIONS (pré-verificação CORS)
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // 🔹 Requisições normais
  if (req.method === "GET") {
    return res.status(200).json({ tasks });
  }

  // 🔹 Caso o método não seja suportado
  return res.status(405).json({ error: "Método não permitido" });
}
