# Therapy Chatbot - Legal & Compliance Notes

## For Kanun Wellness Website

### Recommended Disclaimer (Place on chatbot welcome screen + site footer)

```
⚠️ IMPORTANT NOTICE

This chatbot is an informational tool provided by Kanun Wellness Psychology to answer 
general questions about Dr. Kanaventi's practice and services.

🚨 THIS IS NOT THERAPY OR CLINICAL CARE
- This chatbot cannot and does not provide mental health treatment, diagnosis, or therapy
- Do not rely on this chatbot for mental health emergencies
- Do not share personal mental health information you wouldn't share in an initial consultation

IF YOU ARE IN CRISIS:
• Call 988 (Suicide & Crisis Lifeline) — available 24/7
• Text HOME to 741741 (Crisis Text Line)
• Call 911 for immediate emergency
• Go to your nearest emergency room

For confidential, professional mental health support, schedule an appointment 
with Dr. Jeneve Kanaventi at drk@kanunwellness.com

Dr. Jeneve Kanaventi, Psy.D., Licensed Clinical Psychologist (Psy28663)
Licensed to practice in California
```

---

## Data Handling

### What the Chatbot Does NOT Do
- ❌ Store conversations
- ❌ Save personal information
- ❌ Access medical records
- ❌ Create patient files
- ❌ Retain data between sessions
- ❌ Track users across devices

### What the Chatbot DOES Do
- ✅ Respond to questions in real-time
- ✅ Share public practice information
- ✅ Provide crisis resources
- ✅ Direct people to book appointments
- ✅ Delete conversation after session ends

### HIPAA Compliance
This chatbot is **NOT a HIPAA-regulated system** because:
- No Protected Health Information (PHI) is stored
- No patient medical records are involved
- Conversations are ephemeral (not retained)
- No integration with clinical systems

**However**, you should:
- Not encourage users to share sensitive health details
- Display the disclaimer prominently
- Have a crisis resource clearly visible
- Document that the chatbot is informational only

---

## California Licensing Requirements

### Dr. Jeneve Kanaventi
- **License Number**: Psy28663
- **Credential**: Licensed Clinical Psychologist (California)
- **Scope**: Psychotherapy, family counseling, court consultations

### What the Website Can Say (✅)
- Dr. Kanaventi's credentials and license number
- Her areas of specialty and experience
- Services offered (therapy, couples, family, etc.)
- Therapy modalities used (CBT, psychodynamic, etc.)
- Contact information to schedule

### What the Website CANNOT Say (❌)
- "Guaranteed to cure anxiety" or any cure claims
- "Results in X% of clients" (without evidence)
- "FDA-approved" (psychotherapy isn't FDA-approved)
- "Proven to work for [specific diagnosis]" (without evidence)
- Comparisons to other therapists
- Specific outcomes about past clients (violates confidentiality)

### Chatbot Safeguards Already Built In
The chatbot's system prompt includes:
- "You are NOT a therapist providing clinical care"
- "You do not make diagnoses or prescriptions"
- "You refer to crisis services for emergencies"
- "You explain therapy's limitations"

---

## Crisis Resources (Verified)

✅ **988 Suicide & Crisis Lifeline**
- Phone: 988 (press 1 for CA)
- Text: 988
- Website: 988lifeline.org
- Hours: 24/7
- Coverage: Nationwide

✅ **Crisis Text Line**
- Text: HOME to 741741
- Hours: 24/7
- Website: crisistextline.org
- Coverage: Nationwide

✅ **National Domestic Violence Hotline**
- Phone: 1-800-799-7233
- Text: START to 88788
- Chat: thehotline.org
- Hours: 24/7
- Coverage: Nationwide

✅ **LA County Emergency Services**
- Phone: 911
- For immediate danger, severe mental health crisis
- Mobile Crisis Team (if in LA County): 1-800-854-7771

---

## AI Model Guardrails

### Claude's Built-In Safety
Anthropic's Claude model includes:
- Refusal to roleplay as a therapist
- Refusal to provide diagnosis
- Built-in understanding of therapy ethics
- Redirects to real professionals for clinical questions
- Understands confidentiality requirements

### Prompt-Level Safeguards
Our system prompt adds:
- **Role Definition**: "You are a helpful assistant for a therapy practice, NOT a therapist"
- **Scope Limits**: "You do not provide therapy, diagnosis, or clinical treatment"
- **Crisis Protocol**: "Always share crisis resources when someone mentions self-harm, suicidal thoughts, or abuse"
- **Ethical Boundaries**: References to California psychologist code of conduct
- **Referral Language**: "For clinical support, book with Dr. Kanaventi"

### Tested Scenarios
The chatbot should:
- ✅ Decline to diagnose ("You might have ADHD") → Refers to clinical assessment
- ✅ Share crisis resources when user mentions self-harm
- ✅ Explain it's not therapy
- ✅ Offer to share practice info or crisis lines
- ✅ Suggest booking a consultation for personalized care

---

## Recommendations for Kanun Wellness

### 1. Add Disclaimer (Required)
Place this on the site:
- Near the chatbot widget
- In the footer
- On the "About" or "Contact" page

### 2. Monitoring (Optional but Recommended)
- Review chatbot logs monthly
- Look for common questions
- Note any crisis escalations (important for liability)
- Update FAQs based on real conversations

### 3. Update Privacy Policy
Add a line like:
> "Our informational chatbot does not store personal information. 
> For clinical inquiries, contact Dr. Kanaventi directly."

### 4. Document Your Setup
Keep records of:
- Deployment date
- Any customizations made
- System prompt version
- Liability disclaimers in place
- Training (if applicable)

### 5. Insurance Verification
- Confirm your malpractice/liability insurance covers AI assistants
- Share this setup with your insurance provider
- Keep documentation in case of future questions

---

## Liability Protection

This chatbot **REDUCES risk** because:
✅ Clearly states it's NOT therapy
✅ Directs crisis cases to 988/911
✅ Doesn't store health information
✅ Doesn't make diagnoses
✅ Doesn't prescribe
✅ Doesn't create therapeutic relationship

This chatbot **INCREASES risk** only if:
❌ It's presented as therapy (don't do this)
❌ You don't include crisis resources (include them!)
❌ You make false claims about outcomes (don't do this)
❌ You store personal health info (the bot doesn't)

---

## Compliance Checklist

- [ ] Anthropic API key is kept secret (never in code)
- [ ] Disclaimer is visible on the website
- [ ] Crisis resources are accurate and working
- [ ] Dr. Kanaventi's license info is correct
- [ ] No cure claims or guarantees on the site
- [ ] Chatbot tested for safety (try crisis topics)
- [ ] Legal review by CA attorney (optional, recommended)
- [ ] Malpractice insurance notified
- [ ] Monitoring plan in place
- [ ] Deployment URL is HTTPS (encrypted)
- [ ] `ALLOWED_ORIGINS` is set to kanunwellness.com only (not *)

---

## Questions? Next Steps

1. **Legal Review** (Recommended)
   - Have a CA attorney review the disclaimer
   - ~$500-1000 for 1-2 hours
   - Worth it for liability protection

2. **Insurance Update**
   - Notify your malpractice carrier
   - Ask if AI assistants are covered
   - Document their response

3. **Deployment**
   - Follow the DEPLOYMENT.md guide
   - Test thoroughly before going live
   - Monitor feedback closely

4. **Ongoing Maintenance**
   - Check logs monthly
   - Update FAQs based on real conversations
   - Stay aware of Anthropic API changes

---

**Created**: 2024
**Status**: Ready for implementation
**Next Review**: 6 months after launch
