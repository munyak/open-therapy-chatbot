# open-therapy-chatbot

An open-source, embeddable AI chatbot for therapy practices.

It gives a practice's website a warm, trauma-informed virtual assistant that can answer questions about services, what to expect in therapy, insurance/scheduling, and general mental-health topics — while keeping your Claude API key safely on the server and never diagnosing anyone.

Built with **Node.js + Express** (backend proxy) and **vanilla HTML/CSS/JS** (the widget), so it embeds into any website — Squarespace, Wix, WordPress, a custom site — with a single `<script>` tag.

> ⚠️ **Not a medical device, not therapy.** This assistant provides general information only. It is explicitly instructed never to diagnose or provide treatment, to recognize crisis situations and surface 988/911, and to defer clinical and legal specifics to the licensed practice. Review the system prompt before deploying for a real practice.

---

## Features

- **Embeddable widget** — one `<script>` tag, no frameworks. Renders inside a Shadow DOM so it never collides with the host site's CSS.
- **Secure backend proxy** — the `ANTHROPIC_API_KEY` lives only on the server; the browser never sees it.
- **Practice configuration file** — `config/practice.json` holds the practice's name, services, specialties, hours, contact info, insurance, FAQs, etc. Pre-populated with [Anchor Psychotherapy](https://www.anchorpsychotherapy.com/) as the default example.
- **Clinically and legally aware system prompt**:
  - **DSM-5 awareness** — can explain diagnostic categories and treatment approaches at a general, educational level (never diagnosing).
  - **California therapy-law awareness** — licensing (BBS), confidentiality, mandated reporting, Tarasoff/duty to protect, minor-consent laws, and telehealth rules.
  - **Practice-specific context** loaded from your config file.
  - **Built-in safety** — crisis detection with 988/911 resources, and clear "this is not therapy" disclaimers.
- **Deployment-ready** for Vercel, Railway, Render, Fly, or any Node host.
- **MIT licensed.**

---

## How it works

```
Website visitor
      │
      ▼
[ widget.js ]  ──POST /api/chat──▶  [ Express proxy ]  ──▶  Claude API
 (in browser)                        (your server,           (api.anthropic.com)
                                      holds the API key
                                      + system prompt)
```

The browser only ever talks to **your** server. Your server adds the system prompt and the secret API key, calls Claude, and returns just the assistant's reply.

---

## Quick start (local)

**Requirements:** Node.js 18+ and a Claude API key from <https://console.anthropic.com/settings/keys>.

```bash
# 1. Install dependencies
npm install

# 2. Create your env file and add your key
cp .env.example .env
#    then edit .env and set ANTHROPIC_API_KEY=sk-ant-...

# 3. Run the server
npm start
```

Open <http://localhost:3000/demo.html> and click the chat button in the bottom-right corner.

Health check: <http://localhost:3000/api/health>

---

## Configuration

### Environment variables (`.env`)

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `ANTHROPIC_API_KEY` | ✅ | — | Your Claude API key. **Keep this secret.** |
| `CLAUDE_MODEL` | | `claude-sonnet-4-6` | Which Claude model to use. |
| `PORT` | | `3000` | Port for the server. |
| `ALLOWED_ORIGINS` | | `*` | Comma-separated list of sites allowed to call the API. Lock this to the practice's domain(s) in production. |
| `PRACTICE_CONFIG` | | `./config/practice.json` | Path to the practice config file. |
| `MAX_TOKENS` | | `1024` | Max tokens per reply. |

See [`.env.example`](.env.example) for a copy-paste template. The placeholder `ANTHROPIC_API_KEY=your-key-here` is clearly marked there.

### Practice configuration (`config/practice.json`)

This is where each practice customizes the bot — no code changes needed. Edit the fields to match the practice:

- `practiceName`, `tagline`, `about`
- `clinicians` (name, credentials, bio)
- `location` (address, in-person/telehealth, and which states telehealth is licensed in)
- `contact` (phone, email, website, booking URL)
- `hours`, `freeConsultation`
- `services`, `specialties`, `populationsServed`, `modalities`
- `insurance`, `fees`
- `faqs` (question/answer pairs)
- `crisisResources` (defaults to 988 / 741741 / 911 / DV hotline)
- `jurisdiction` (which state's law the assistant should reference — defaults to California)
- `tone` (how the assistant should sound)

The included default is filled in with **Anchor Psychotherapy, Inc.** (Bren M. Chasse, LMFT, Pasadena, CA). Replace it with your own practice's details. Fees and insurance are intentionally left as "contact the practice" placeholders since they weren't publicly listed — fill them in if you know them.

> **Tailoring the law section:** the system prompt is written for **California** practices (BBS, CANRA, Tarasoff, CA telehealth/minor-consent rules). If you deploy for a practice in another state, update `jurisdiction.primaryState` and review/adjust the California-specific legal language in `src/systemPrompt.js`.

---

## Embedding on a website

Once deployed, the practice's website managers add **one tag** before the closing `</body>`:

```html
<script
  src="https://YOUR-DEPLOYMENT/widget.js"
  data-api="https://YOUR-DEPLOYMENT"
  data-accent="#2f6f6a"
  data-title="Anchor Psychotherapy"
  defer></script>
```

| Attribute | Required | Description |
| --- | --- | --- |
| `src` | ✅ | URL to `widget.js` on your deployment. |
| `data-api` | | Base URL of your backend. Defaults to the script's origin, so you can omit it if `widget.js` is served from the same server. |
| `data-accent` | | Brand color (hex) for the button and bubbles. |
| `data-title` | | Header title. Falls back to the practice name from the backend. |
| `data-position` | | `right` (default) or `left`. |

**Platform notes:**
- **Squarespace:** Settings → Advanced → Code Injection → Footer.
- **Wix:** Settings → Custom Code → add to Body - end.
- **WordPress:** use a "header/footer scripts" plugin, or paste into the theme footer.

---

## Deploying

The app is a standard Node/Express server — host it anywhere and set the env vars (especially `ANTHROPIC_API_KEY`).

**Railway / Render / Fly:**
1. Connect the repo.
2. Set the start command to `npm start`.
3. Add `ANTHROPIC_API_KEY` (and optionally `ALLOWED_ORIGINS`) as environment variables.

**Vercel:**
- A [`vercel.json`](vercel.json) is included that routes all traffic to the Express app.
- Add `ANTHROPIC_API_KEY` in the Vercel project's Environment Variables.

After deploying, point the widget's `src`/`data-api` at your deployment URL and lock `ALLOWED_ORIGINS` to the practice's domain(s).

---

## Security & safety notes

- **Never commit `.env`.** It's already in `.gitignore`. The API key stays server-side.
- **Lock `ALLOWED_ORIGINS`** to the practice's real domain(s) in production so others can't run up your API bill.
- **The system prompt enforces guardrails** (no diagnosis, crisis resources, "not therapy" disclaimers), but you should review `src/systemPrompt.js` and the disclaimer text for your jurisdiction and risk tolerance before going live.
- This is **not HIPAA-compliant out of the box** and is intended for general, public-facing informational chat — not for transmitting protected health information. Don't collect PHI through it.

---

## Project structure

```
open-therapy-chatbot/
├── config/
│   └── practice.json       # Practice details (edit this per practice)
├── public/
│   ├── widget.js           # Embeddable chat widget (vanilla JS)
│   └── demo.html           # Local demo / preview page
├── src/
│   ├── server.js           # Express proxy server
│   └── systemPrompt.js     # Builds the Claude system prompt
├── .env.example            # Env template (copy to .env)
├── vercel.json             # Vercel deployment config
├── package.json
├── LICENSE                 # MIT
└── README.md
```

---

## Contributing

Issues and PRs welcome. This is meant to be a generic starting point any therapy practice can fork and adapt.

## License

[MIT](LICENSE) — free to use, modify, and distribute.

---

*Built for [Anchor Psychotherapy](https://www.anchorpsychotherapy.com/), generalized for any practice.*
