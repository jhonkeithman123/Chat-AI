import express from "express";

const app = express();
app.use(express.json());

app.post("/infer", (req, res) => {
  const { input } = req.body as { input?: string };
  if (!input) return res.status(400).json({ error: "input required" });
  // Placeholder inference — replace with TF.js model inference
  const output = `model-reply: ${input}`;
  res.json({ output });
});

if (require.main === module) {
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log(`model service listening on ${port}`));
}
