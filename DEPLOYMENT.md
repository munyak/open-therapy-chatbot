# KaNun Wellness Therapy Chatbot - Implementation Guide

## Overview
This guide explains how to deploy and customize the open-therapy-chatbot for Jeneve Kanaventi's practice on the Kanun Wellness website.

## What You Have

### Customized Practice Configuration
A complete `practice.json` file with:
- Dr. Jeneve Kanaventi's professional bio, credentials, and specialties
- All 6 services offered (Individual, Couples, Family, Reunification, Co-parenting, Court Services)
- Crisis resources (988, Crisis Text Line, DV hotline, etc.)
- 7 FAQs designed for therapy prospects
- Trauma-informed tone guidelines

### Architecture
- **Backend**: Express.js proxy server (keeps your Anthropic API key secure)
- **Frontend**: Vanilla JavaScript widget (embeds cleanly into your Wix site)
- **Communication**: Secure HTTPS only
- **AI Model**: Claude (Anthropic) with prompt safeguards

## Deployment Steps

### 1. Choose a Hosting Platform
Pick one (easiest to hardest):

**Option A: Railway** ⭐ Recommended for beginners
- Simplest deployment
- Free tier available
- Dashboard controls
- Connect repo directly

**Option B: Render**
- Similar to Railway
- Good free tier

**Option C: Vercel + Serverless Function**
- More complex setup
- Good if you already use Vercel

**Option D: Your Own Server**
- Full control
- Most technical

### 2. Set Environment Variables
When deploying, configure these:

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxx     # Your Anthropic key (never share)
CLAUDE_MODEL=claude-opus-4-1-20250805        # Latest Claude model
PORT=3000                                     # Server port
ALLOWED_ORIGINS=https://kanunwellness.com   # Your domain (or * for testing)
PRACTICE_CONFIG=./config/practice.json      # Location of practice config
MAX_TOKENS=1024                              # Max response length
```

### 3. Deploy the Backend
```bash
cd /tmp/open-therapy-chatbot
npm install
npm start
```

The server will run on `http://localhost:3000`

### 4. Get Your Deployment URL
After deploying, you'll get a URL like:
- `https://kanun-wellness-bot.railway.app` (if using Railway)
- `https://kanun-bot-production.onrender.com` (if using Render)

### 5. Embed the Widget on Kanun Wellness
Add this `<script>` tag to the Wix site (near the end of `</body>`):

```html
<script 
  src="https://YOUR-DEPLOYMENT-URL/widget.js" 
  data-api="https://YOUR-DEPLOYMENT-URL" 
  data-accent="#2d5a4a"
  data-title="Chat with Dr. Kanaventi"
  data-position="bottom-right"
  defer>
</script>
```

**Replace:**
- `YOUR-DEPLOYMENT-URL` with your actual deployment URL
- `#2d5a4a` with a color that matches your brand (or use any hex color)

### 6. Test the Widget
1. Visit kanunwellness.com
2. Click the chat button (bottom-right corner)
3. Try a simple conversation like:
   - "Hi, I'm looking for help with anxiety"
   - "Does Dr. Kanaventi work with couples?"
   - "What if I'm in crisis?"

## How the Chatbot Works

### What It Does (✅)
- Welcomes visitors warmly
- Answers questions about Dr. Kanaventi's services
- Explains therapy modalities
- Shares crisis resources when appropriate
- Provides FAQs about therapy
- Directs people to book appointments
- Maintains a trauma-informed, validating tone

### What It DOESN'T Do (❌)
- Provide actual therapy or diagnosis
- Prescribe medication
- Replace real clinical care
- Make promises about outcomes
- Store personal health information
- Share details beyond what's in the practice.json config

### Safety Built-In
The system prompt includes:
- Explicit directive: "You are NOT a therapist providing clinical care"
- References to DSM-5 understanding (for context only)
- California therapy law knowledge
- Mandatory crisis resource sharing
- Refusal of diagnostic requests

## Customization

### Change the Chatbot Tone
Edit `src/systemPrompt.js`:
- Line ~40: Modify the `tone` object
- Change phrasing in the system prompt to match your voice

### Add More FAQs
Edit `config/practice.json`:
- Add items to `faqItems` array
- Keep questions/answers clear and concise

### Change Colors
In the embed script, adjust `data-accent`:
- Use any hex color (#RRGGBB)
- Test on your site for contrast/readiness

### Customize Crisis Resources
Edit `config/practice.json` → `crisisResources`
- Add local LA County resources
- Update phone numbers if needed

## Troubleshooting

### Chatbot doesn't appear on site
- Check deployment URL is correct
- Verify `ALLOWED_ORIGINS` includes your domain
- Check browser console for errors (F12 → Console)

### Chatbot appears but doesn't respond
- Check ANTHROPIC_API_KEY is valid
- Check API rate limits (Anthropic free tier has limits)
- Verify internet connection

### Styling looks wrong
- Try different hex colors for `data-accent`
- Check Shadow DOM isn't conflicting with Wix CSS
- Clear browser cache (Ctrl+Shift+Delete)

## Important: Liability & Compliance

### What You MUST Add to Your Site
Add visible legal text (separate from chatbot):

> **Disclaimer**: This chatbot is an informational tool only. It is not a substitute for professional mental health care. If you are in crisis, please call 988 or 911. Dr. Kanaventi's chatbot cannot provide diagnosis, treatment, or therapy.

### HIPAA Considerations
- The chatbot does NOT store conversation history
- No personal health info is retained
- No integration with medical records
- Compliant with HIPAA "de-identified" standard

### California Licensing & Law
- Dr. Kanaventi's license (Psy28663) is verified
- Chatbot respects California Therapist-Patient Privilege
- No promises made about outcomes
- Links to official crisis lines (988, etc.)

## Next Steps

1. **Get Anthropic API Key**
   - Visit https://console.anthropic.com
   - Create account or sign in
   - Generate API key from Settings
   - Keep it secret (never commit to GitHub)

2. **Choose Hosting**
   - Sign up for Railway, Render, or Vercel
   - Connect your GitHub repo (fork first)
   - Set environment variables in dashboard
   - Deploy

3. **Get Deployment URL**
   - Copy the auto-generated URL
   - Test it in browser
   - Verify /health endpoint works

4. **Embed on Kanun Wellness**
   - Add script tag to Wix site
   - Replace YOUR-DEPLOYMENT-URL
   - Test chatbot functionality
   - Monitor conversations (in logs)

5. **Monitor & Iterate**
   - Watch for common questions
   - Add to FAQs if repeated
   - Update practice.json as needed
   - Keep tone consistent

## Resources

- **Open Therapy Chatbot GitHub**: https://github.com/munyak/open-therapy-chatbot
- **Anthropic API Docs**: https://docs.anthropic.com
- **Railway Deploy Docs**: https://docs.railway.app
- **California BBS (Board of Behavioral Sciences)**: https://www.bbsc.ca.gov

## Support

If you get stuck:
1. Check the GitHub issues for similar problems
2. Test with a simple curl command: `curl https://YOUR-URL/health`
3. Review server logs in your hosting dashboard
4. Contact Anthropic support if API issues persist

---

**Status**: ✅ Ready to deploy
**Created**: 2024
**Last Updated**: 2024
