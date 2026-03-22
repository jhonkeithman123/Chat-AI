import express from "express";
import { authMiddleware } from "../../services/auth/src/middleware";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));

// Simple chat endpoint (stub)
app.post("/api/v1/chat", authMiddleware, (req, res) => {
  const { message } = req.body as { message?: string };
  if (!message) return res.status(400).json({ error: "message required" });

  // TODO: orchestrate preprocessing -> inference -> memory
  const reply = `echo: ${message}`;
  res.json({ reply });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`backend listening on ${port}`));
