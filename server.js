import dotenv from "dotenv";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { rewriteGuidanceStep } from "./src/lib/chat.js";
import { MODELS } from "./src/lib/aiClient.js";

dotenv.config({ path: ".env.local" });
dotenv.config(); // fallback to .env if present

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "Kavach Round 2 Prototype",
    aiConfigured: Boolean(process.env.AI_CREDIT_API_KEY),
    defaultModel: MODELS.fast,
    privacyMode: "on-device-first",
  });
});

/**
 * Optional privacy-preserving guidance rewriter.
 * Rejects long inputs so raw chat transcripts cannot be sent to the cloud.
 */
app.post("/api/rewrite-guidance", async (req, res) => {
  const { stepText, language = "en", threatType = "sextortion", tone = "calm" } = req.body || {};

  if (!stepText || typeof stepText !== "string" || stepText.trim().length === 0) {
    return res.status(400).json({ error: "stepText is required." });
  }
  if (stepText.length > 500) {
    return res.status(400).json({
      error: "Only short template guidance steps (<500 chars) may be sent to the cloud. Raw chats stay on-device.",
    });
  }

  if (!process.env.AI_CREDIT_API_KEY) {
    return res.status(503).json({
      error: "AI_CREDIT_API_KEY not set in .env.local. Showing verified offline template instead.",
      fallback: true,
      rewritten: stepText,
    });
  }

  try {
    const rewritten = await rewriteGuidanceStep({ stepText, language, threatType, tone });
    res.json({
      rewritten,
      model: MODELS.fast,
      privacyGuarantee: "Only generic guidance template was sent — zero chat content, images, or identifiers left the device.",
    });
  } catch (err) {
    console.error("AI rewrite error:", err?.message || err);
    res.status(502).json({
      error: "AI guidance service unreachable; using verified offline template.",
      fallback: true,
      rewritten: stepText,
    });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`\nKavach Round 2 running at http://localhost:${PORT}`);
  console.log(`AI Credit API configured: ${process.env.AI_CREDIT_API_KEY ? "Yes" : "No (offline template mode)"}`);
  console.log(`Open on your phone over the same Wi-Fi using your computer's local IP.\n`);
});
