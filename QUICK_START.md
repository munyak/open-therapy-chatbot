# Quick Start: 5 Steps to Launch Kanun Wellness Therapy Chatbot

## 📋 Before You Start
- [ ] Anthropic API key (get from https://console.anthropic.com)
- [ ] GitHub account (to fork the repo or push code)
- [ ] Choice of hosting (Railway recommended)
- [ ] Access to kanunwellness.com Wix dashboard

---

## ⚡ Step 1: Get Your Anthropic API Key (5 min)

1. Go to https://console.anthropic.com
2. Sign up or log in
3. Click "API Keys" → "Create Key"
4. Copy the key (starts with `sk-ant-`)
5. **SAVE IT SAFELY** (never commit to GitHub!)

**Cost**: Pay-as-you-go (~$0.003 per chat, varies by model)

---

## ⚡ Step 2: Fork & Prepare the Code (5 min)

### Option A: Use the existing repo (simpler)
1. Go to https://github.com/munyak/open-therapy-chatbot
2. Click "Fork" (top-right)
3. You now have your own copy

### Option B: Use the customized version (from here)
1. Copy the files from `/tmp/open-therapy-chatbot/` locally:
   ```bash
   cp -r /tmp/open-therapy-chatbot ~/kanun-wellness-bot
   cd ~/kanun-wellness-bot
   git init
   git add .
   git commit -m "Initial: Kanun Wellness chatbot"
   git remote add origin https://github.com/YOUR-USERNAME/kanun-wellness-bot
   git push -u origin main
   ```

---

## ⚡ Step 3: Deploy to Railway (10 min)

### A. Create Railway Account
1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project"

### B. Connect Your Repo
1. Select "Deploy from GitHub"
2. Authorize Railway to access your GitHub
3. Select `kanun-wellness-bot` (or your fork)
4. Railway auto-detects Node.js → click "Deploy"

### C. Set Environment Variables
1. In Railway dashboard, click your project
2. Click "Variables"
3. Add these:
   ```
   ANTHROPIC_API_KEY = sk-ant-xxxxx    (your key from Step 1)
   CLAUDE_MODEL = claude-opus-4-1-20250805
   PORT = 3000
   ALLOWED_ORIGINS = https://kanunwellness.com
   PRACTICE_CONFIG = ./config/practice.json
   MAX_TOKENS = 1024
   ```
4. Click "Save"

### D. Deploy
1. Railway auto-deploys after you save variables
2. Wait ~2-3 minutes
3. Click "View Logs" to confirm it's running
4. You'll see: `Server running on port 3000`

### E. Get Your URL
1. In Railway, click your project → "Settings"
2. Look for "Generated Domain"
3. It'll be like: `https://kanun-wellness-bot-production.up.railway.app`
4. Copy this URL

---

## ⚡ Step 4: Test the Backend (2 min)

Open this in your browser:
```
https://YOUR-RAILWAY-URL/health
```

You should see:
```json
{"status": "OK"}
```

If you see an error, check:
- Railway logs for errors
- API key is correct
- Network connection

---

## ⚡ Step 5: Embed on Kanun Wellness (3 min)

### A. Get the Embed Code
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

**Replace** `YOUR-RAILWAY-URL` with your actual Railway URL

### B. Add to Wix
1. Log into kanunwellness.com (Wix)
2. Go to "Settings" → "Custom Code"
3. Scroll to "Footer Code" or "Head Code"
4. Paste the script tag
5. Click "Save & Publish"

### C. Test on Live Site
1. Go to kanunwellness.com
2. Look bottom-right for chat button
3. Click it
4. Try asking: "Hi, who is Dr. Kanaventi?"

---

## ✅ Success Checklist

After completing all 5 steps, verify:

- [ ] Anthropic API key works (tested via Railway logs)
- [ ] Railway shows "Deployed" status
- [ ] `/health` endpoint returns `{"status": "OK"}`
- [ ] Chat widget appears on kanunwellness.com
- [ ] Chatbot responds to "Hi"
- [ ] Chatbot knows about Dr. Kanaventi's services
- [ ] Chatbot shares crisis resources when asked about emergencies

---

## 🔧 Troubleshooting (Quick Fixes)

| Problem | Solution |
|---------|----------|
| Widget doesn't appear | Clear browser cache (Ctrl+Shift+Delete), wait 5 min for Wix to publish |
| Chatbot doesn't respond | Check Railway logs for errors; verify API key |
| Styling looks wrong | Try different hex color in `data-accent` |
| CORS errors in console | Check `ALLOWED_ORIGINS` includes kanunwellness.com |
| 404 error on deployment URL | Railway might still be building; wait 2-3 min |

---

## 💰 Costs

| Item | Cost |
|------|------|
| Railway hosting | Free tier (5GB/month) or $5+/month |
| Anthropic API | ~$0.003 per chat |
| Wix site | Your existing plan |
| Total setup | ~$0 to $50/month |

---

## 📞 Support

- **Railway Issues**: https://railway.app/support
- **Anthropic Issues**: https://support.anthropic.com
- **General Questions**: Check DEPLOYMENT.md or LEGAL_COMPLIANCE.md

---

## 🚀 Next: Monitor & Iterate

### Week 1
- Monitor chatbot conversations (Railway logs)
- Ask colleagues to test it
- Check that crisis resources work
- Ensure disclaimer is visible

### Month 1
- Review common questions
- Add popular questions to FAQs
- Check user feedback
- Tweak colors/text if needed

### Ongoing
- Update practice.json as services change
- Keep API key secure
- Monitor Railway usage
- Stay aware of new Claude models

---

## 📄 Final Reminders

✅ **DO:**
- Keep API key secret
- Use HTTPS only (Railway provides this)
- Display legal disclaimer
- Test crisis resources regularly
- Monitor for feedback

❌ **DON'T:**
- Share your API key
- Make therapy claims
- Store patient data in chatbot
- Forget to add crisis resources
- Ignore user complaints

---

**Status**: Ready to deploy!
**Estimated time**: 25 minutes total
**Questions**: See DEPLOYMENT.md or LEGAL_COMPLIANCE.md

Good luck! 🎉
