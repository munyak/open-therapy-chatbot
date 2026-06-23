/**
 * open-therapy-chatbot — backend proxy server
 *
 * A minimal Express server that:
 *   - Loads the practice config and builds the system prompt
 *   - Exposes POST /api/chat, which proxies the conversation to the Claude API
 *   - Keeps the ANTHROPIC_API_KEY entirely server-side (never sent to the browser)
 *   - Serves the embeddable widget and a demo page from /public
 *
 * No Anthropic SDK is required — we call the REST API with the built-in fetch.
 */

import "dotenv/config";
import express from "express";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { buildSystemPrompt } from "./systemPrompt.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

// ── Config ────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.ANTHROPIC_API_KEY;
const MODEL = process.env.CLAUDE_MODEL || "claude-sonnet-4-6";
const MAX_TOKENS = parseInt(process.env.MAX_TOKENS || "1024", 10);
const PRACTICE_CONFIG = process.env.PRACTICE_CONFIG || "./config/practice.json";
const ANTHROPIC_VERSION = "2023-06-01";

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "*")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

// Load practice config once at startup.
let practice;
try {
  const configPath = resolve(ROOT, PRACTICE_CONFIG);
  practice = JSON.parse(readFileSync(configPath, "utf8"));
  console.log(`✓ Loaded practice config: ${practice.practiceName} (${configPath})`);
} catch (err) {
  console.error(`✗ Could not load practice config at "${PRACTICE_CONFIG}":`, err.message);
  process.exit(1);
}

const SYSTEM_PROMPT = buildSystemPrompt(practice);

if (!API_KEY || API_KEY === "your-key-here") {
  console.warn(
    "⚠  ANTHROPIC_API_KEY is not set (or still the placeholder). " +
      "Set it in your .env file before the chatbot can respond. See .env.example."
  );
}

// ── App ─────────────────────────────────────────────────────────────────────
const app = express();
app.use(express.json({ limit: "256kb" }));

// Simple, explicit CORS so the widget can be embedded cross-origin.
app.use((req, res, next) => {
  const origin = req.headers.origin;
  const allowAll = ALLOWED_ORIGINS.includes("*");
  if (allowAll) {
    res.setHeader("Access-Control-Allow-Origin", "*");
  } else if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// Serve the widget + demo page.
app.use(express.static(join(ROOT, "public")));

// Health check (useful for Railway/Vercel/Render).
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    practice: practice.practiceName,
    model: MODEL,
    apiKeyConfigured: Boolean(API_KEY && API_KEY !== "your-key-here"),
  });
});

// Expose a little non-sensitive practice metadata so the widget can brand itself.
app.get("/api/practice", (_req, res) => {
  res.json({
    practiceName: practice.practiceName,
    tagline: practice.tagline || "",
    greeting:
      practice.greeting ||
      `Hi! I'm the virtual assistant for ${practice.practiceName}. I can help with questions about our services, what to expect in therapy, and how to get started. How can I help today?`,
  });
});

// ── Chat proxy ───────────────────────────────────────────────────────────────
app.post("/api/chat", async (req, res) => {
  if (!API_KEY || API_KEY === "your-key-here") {
    return res.status(503).json({
      error: "The assistant is not configured yet. Please set ANTHROPIC_API_KEY on the server.",
    });
  }

  const { messages } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Request body must include a non-empty 'messages' array." });
  }

  // Sanitize: only keep role + string text, only user/assistant turns, cap history.
  const cleaned = messages
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-20)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 8000) }));

  if (cleaned.length === 0) {
    return res.status(400).json({ error: "No valid messages provided." });
  }

  try {
    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": API_KEY,
        "anthropic-version": ANTHROPIC_VERSION,
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        system: SYSTEM_PROMPT,
        messages: cleaned,
      }),
    });

    if (!upstream.ok) {
      const detail = await upstream.text();
      console.error(`Claude API error (${upstream.status}):`, detail);
      return res.status(502).json({
        error: "The assistant had trouble responding. Please try again in a moment.",
      });
    }

    const data = await upstream.json();
    const reply =
      (data.content || [])
        .filter((block) => block.type === "text")
        .map((block) => block.text)
        .join("\n")
        .trim() || "I'm sorry, I didn't catch that. Could you rephrase?";

    res.json({ reply });
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

app.listen(PORT, () => {
  console.log(`✓ open-therapy-chatbot running at http://localhost:${PORT}`);
  console.log(`  Demo page:   http://localhost:${PORT}/demo.html`);
  console.log(`  Model:       ${MODEL}`);
  console.log(`  Allowed origins: ${ALLOWED_ORIGINS.join(", ")}`);
});
