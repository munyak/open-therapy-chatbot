# Kanun Wellness Chatbot - Netlify + GitHub Deployment

## Overview

Deploy the therapy chatbot backend to a service that works with your Netlify frontend.

**Architecture:**
- Frontend: Hosted on Netlify (your existing site)
- Backend API: Hosted separately (Railway, Render, or Vercel)
- GitHub: Single source of truth for code
- Claude API: Anthropic (pay-as-you-go)

---

## Option 1: Deploy Backend to Railway (Recommended)

### Step 1: Get Anthropic API Key
1. Go to https://console.anthropic.com
2. Sign up or log in
3. Click "API Keys" → "Create Key"
4. Copy the key (starts with `sk-ant-`)
5. **Save it safely**

### Step 2: Push Code to GitHub

Since you already have the repo (`munyak/open-therapy-chatbot`), make sure the customized files are there:

```bash
cd ~/path/to/open-therapy-chatbot
git add config/practice.json
git commit -m "Add Kanun Wellness practice configuration"
git push origin main
```

**Files to ensure are in GitHub:**
- `config/practice.json` (✅ customized for Kanun Wellness)
- `src/server.js`
- `src/systemPrompt.js`
- `public/widget.js`
- `package.json`
- `.env.example`

### Step 3: Deploy to Railway

1. Go to https://railway.app
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Authorize Railway to access your GitHub
5. Select `munyak/open-therapy-chatbot`
6. Railway auto-detects Node.js

### Step 4: Set Environment Variables in Railway

In Railway dashboard:
1. Click your project
2. Click "Variables"
3. Add these:

```
ANTHROPIC_API_KEY = sk-ant-xxxxx        (from Step 1)
CLAUDE_MODEL = claude-opus-4-1-20250805
PORT = 3000
ALLOWED_ORIGINS = https://kanunwellness.com
PRACTICE_CONFIG = ./config/practice.json
MAX_TOKENS = 1024
```

4. Click "Save"
5. Railway auto-deploys (wait 2-3 min)

### Step 5: Get Your Backend URL

In Railway:
1. Click your project → "Settings"
2. Look for "Generated Domain"
3. Copy it (e.g., `https://kanun-wellness-bot-production.up.railway.app`)

### Step 6: Verify Backend Works

Open in browser:
```
https://YOUR-RAILWAY-URL/health
```

You should see:
```json
{"status": "OK"}
```

---

## Step 7: Update Your Netlify Site

Your Netlify site needs to embed the chatbot widget.

### Option A: Via Netlify UI

1. Log into netlify.com
2. Select your site
3. Go to "Build & Deploy" → "Post-processing" → "Snippet Injection"
4. Add this in the **End of body** section:

```html
<script 
  src="https://YOUR-RAILWAY-URL/widget.js" 
  data-api="https://YOUR-RAILWAY-URL" 
  data-accent="#2d5a4a"
  data-title="Chat with Dr. Kanaventi"
  data-position="bottom-right"
  defer>
</script>
```

Replace `YOUR-RAILWAY-URL` with your actual Railway URL.

5. Click "Save"

### Option B: Via HTML File

If you want more control, edit your site's `index.html` or `_document.html`:

```html
<!DOCTYPE html>
<html>
  <head>
    <!-- your existing head content -->
  </head>
  <body>
    <!-- your existing body content -->
    
    <script 
      src="https://YOUR-RAILWAY-URL/widget.js" 
      data-api="https://YOUR-RAILWAY-URL" 
      data-accent="#2d5a4a"
      data-title="Chat with Dr. Kanaventi"
      data-position="bottom-right"
      defer>
    </script>
  </body>
</html>
```

Commit and push to GitHub → Netlify auto-deploys.

### Step 8: Test on Netlify

1. Go to your Netlify site (e.g., kanunwellness.com)
2. Look for chat button (bottom-right corner)
3. Click it
4. Try asking: "Who is Dr. Kanaventi?"

---

## Alternative: Deploy Backend to Vercel

If you prefer Vercel (also integrates well with GitHub):

### Step 1-2: Same as Railway (API key, push to GitHub)

### Step 3: Deploy to Vercel

1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repo
4. Vercel auto-detects Node.js
5. Click "Deploy"

### Step 4: Set Environment Variables

In Vercel:
1. Go to project → "Settings" → "Environment Variables"
2. Add the same variables as Railway:

```
ANTHROPIC_API_KEY = sk-ant-xxxxx
CLAUDE_MODEL = claude-opus-4-1-20250805
ALLOWED_ORIGINS = https://kanunwellness.com
MAX_TOKENS = 1024
```

3. Click "Save" and Vercel redeploys

### Step 5: Get Your URL

Vercel provides a URL like: `https://kanun-wellness-bot.vercel.app`

---

## Alternative: Deploy Backend to Render

Similar to Railway, just different interface:

1. Go to https://render.com
2. New → Web Service → Connect GitHub
3. Select your repo
4. Set same environment variables
5. Deploy (takes 2-3 min)
6. Get your URL

---

## Troubleshooting

### Chatbot doesn't appear on Netlify site
- [ ] Clear browser cache (Ctrl+Shift+Delete)
- [ ] Check script tag is in HTML
- [ ] Open browser console (F12) → look for errors
- [ ] Verify backend URL is correct
- [ ] Wait 5 min for Netlify to publish changes

### Chatbot appears but doesn't respond
- [ ] Check backend health: `https://YOUR-BACKEND-URL/health`
- [ ] Verify API key is valid
- [ ] Check Railway/Render/Vercel logs for errors
- [ ] Check `ALLOWED_ORIGINS` includes your Netlify domain

### CORS error in console
- [ ] Make sure `ALLOWED_ORIGINS` includes your Netlify domain
- [ ] Backend must be HTTPS (all platforms provide this)
- [ ] Restart backend after changing environment variables

### 404 error on backend URL
- [ ] Backend might still be deploying (wait 2-3 min)
- [ ] Check deployment logs in Railway/Render/Vercel
- [ ] Verify repo code was pushed to GitHub

---

## Updating the Chatbot

When you want to update practice.json or other code:

### To Update practice.json
```bash
cd ~/path/to/open-therapy-chatbot
# Edit config/practice.json
git add config/practice.json
git commit -m "Update practice info"
git push origin main
```

Your hosting platform (Railway/Render/Vercel) **auto-deploys** after you push to GitHub.

### To Update System Prompt
Edit `src/systemPrompt.js`, commit, push, auto-deploys.

### To Update Widget Styling
Edit `public/widget.js`, commit, push, auto-deploys.

---

## Security Checklist

- [ ] API key is in environment variables (NOT in code)
- [ ] API key is never committed to GitHub
- [ ] Backend uses HTTPS (hosting platforms handle this)
- [ ] `ALLOWED_ORIGINS` is set to your Netlify domain (not `*`)
- [ ] Legal disclaimer is visible on your site
- [ ] Crisis resources (988, etc.) are tested

---

## Cost Summary

| Service | Cost |
|---------|------|
| Railway hosting | Free tier or $5+/month |
| Vercel hosting | Free tier or $10+/month |
| Render hosting | Free tier or $7+/month |
| Anthropic API | ~$0.003 per chat (pay-as-you-go) |
| Netlify site | Your existing plan |
| GitHub | Free |
| **Total** | $0-100/month |

---

## Next Steps

1. **Get Anthropic API key** → 5 min
2. **Push code to GitHub** → 2 min
3. **Deploy backend** (Railway/Render/Vercel) → 5 min
4. **Add widget to Netlify** → 5 min
5. **Test** → 5 min
6. **Total: ~25 minutes**

---

## Quick Command Reference

```bash
# Push code to GitHub
cd ~/path/to/open-therapy-chatbot
git add .
git commit -m "Kanun Wellness chatbot deployment"
git push origin main

# Test backend health
curl https://YOUR-BACKEND-URL/health

# View backend logs (depends on platform)
# Railway: Dashboard → Logs tab
# Vercel: vercel logs
# Render: Dashboard → Logs tab
```

---

**Status**: Ready to deploy
**Platform**: Netlify + GitHub + Claude API
**Timeline**: 25 minutes
