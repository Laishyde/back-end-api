import { VercelRequest, VercelResponse } from "@vercel/node";

export default function handler(req: VercelRequest, res: VercelResponse) {
  // Libera o acesso do frontend (porta 5173)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Tratamento da requisição OPTIONS (pré-verificação CORS)
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // Resposta normal
  res.status(200).json({ message: "Olá Laís! 🌟 Sua API Serverless está com CORS liberado!" });
}
