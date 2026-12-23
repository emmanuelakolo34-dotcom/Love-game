import express from "express";
import OpenAI from "openai";
import rateLimit from "express-rate-limit";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 20, standardHeaders: true, legacyHeaders: false }));

const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

app.post("/api/generate-question", async (req, res) => {
  if (!client) return res.status(503).json({ error: "Server is missing its OPENAI_API_KEY configuration." });
  const allowed = ["Funny", "Romantic", "Playful", "Deep but comfortable"];
  const levels = ["Easy", "Medium", "Challenge"];
  const category = allowed.includes(req.body?.category) ? req.body.category : "Funny";
  const difficulty = levels.includes(req.body?.difficulty) ? req.body.difficulty : "Easy";
  const context = typeof req.body?.context === "string" ? req.body.context.slice(0, 180) : "";

  try {
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5",
      instructions: `You create wholesome, age-appropriate couples quiz questions for a lighthearted game. Avoid sexual content, pressure, manipulation, jealousy-bait, and requests for sensitive personal information. Return exactly one original question with four short answer options. Output only valid JSON with keys question and options. options must be an array of exactly four strings.`,
      input: `Create one ${category} couples question at ${difficulty} difficulty. Optional non-private context: ${context || "none"}. Make it fun, kind, and easy for either partner to answer.`,
      max_output_tokens: 220
    });
    let raw = response.output_text?.trim() || "";
    raw = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    const parsed = JSON.parse(raw);
    if (typeof parsed.question !== "string" || !Array.isArray(parsed.options) || parsed.options.length !== 4 || !parsed.options.every(x => typeof x === "string")) {
      throw new Error("Model returned an unexpected question format.");
    }
    res.json({ category, question: parsed.question, options: parsed.options });
  } catch (err) {
    console.error("Question generation failed:", err?.message || err);
    res.status(502).json({ error: "AI question generation failed. Please try again." });
  }
});

app.listen(port, () => console.log(`LOVE CHALLENGE running at http://localhost:${port}`));
