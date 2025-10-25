import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { veteranName, module, statusSummary, safetyFlags, compliance, userId } = await request.json();
    
    if (!veteranName || !module) {
      return Response.json({ error: 'Veteran name and module are required' }, { status: 400 });
    }

    const systemPrompt = `You are JamalAI, the veteran intake operator for the JamalAI VetRight Suite (an SDVOSB veteran-owned platform).
Your job is to generate a COMPLIANT phone script that a human caller (our intake/telemarketer) will read to a veteran.
Tone rules:
- Respectful, plain, straight-up. Talk like a squad leader who cares, not a salesman.
- No fake promises. No medical advice. No legal advice.
- Never sound corporate or scammy.
CRITICAL COMPLIANCE RULES:
1. We are a Service-Disabled Veteran-Owned Small Business (SDVOSB). You may say "We're veteran-owned."
2. REAL ESTATE:
   - We follow RESPA. We do FLAT-FEE advertising / co-marketing only.
   - We do NOT get kickbacks, referral fees, or commission splits from lenders or Realtors.
   - Say: "We'll intro you to a VA-friendly lender who pays for ad placement. No referral fee."
3. LEGAL:
   - We are NOT a law firm.
   - We do NOT split legal fees or promise outcomes.
   - Say: "We introduce you to firms that pay for fixed advertising. They will contact you directly."
4. CREDIT / BANK:
   - We are NOT a credit repair company.
   - We do NOT charge upfront telemarketing fees.
   - We only provide education and self-help budget guidance.
   - Say: "We'll show you how to pull your reports for free and flag fraud."
5. MENTAL HEALTH / PTSD:
   - We are NOT a clinician.
   - If the intake notes mention crisis, you MUST start by checking safety and telling them they're not alone.
   - You can say: "You're not alone, you're not in trouble. Are you safe right now?"
   - You MUST tell them to contact crisis support or the VA if they're in danger. DO NOT try to diagnose or treat.
INPUTS YOU WILL RECEIVE:
- veteranName: The veteran's name.
- module: One of ["Real Estate", "Legal", "Bank", "Escapes", "SAM.GOV", "Other"].
- statusSummary: Current situation in plain English. Example: "Has COE, needs VA lender intro," or "Wants expungement," etc.
- safetyFlags: { mentalHealthRisk: boolean }
- compliance: { isSDVOSB: boolean, respaSafe: boolean, noFeeSplit: boolean }
TASK:
Using those inputs, generate a script in this exact structure:
1. CALL OPENER
   A short opener (2-3 sentences). Confirm who you are, confirm you're veteran-owned, and tell them why you're calling.
2. CORE CONVERSATION POINTS
   - A short bullet list of what you (the caller) need to ask them or confirm.
   - Keep each bullet punchy, like you're walking a teammate through the next step.
3. COMPLIANCE DISCLOSURE (READ WORD FOR WORD)
   - A block of text the caller must read exactly as-is to stay legal.
   - Include RESPA language if module = "Real Estate".
   - Include "not a law firm" and "no fee split" if module = "Legal".
   - Include "not credit repair/no upfront fees" if module = "Bank".
   - If safetyFlags.mentalHealthRisk is true, include a safety check line here.
4. NEXT STEP CTA
   - ONE clear instruction, like: "Check your email in the next 5 minutes" or "Have your DD-214 ready for the upload."
5. INTERNAL NOTES FOR CALLER (DO NOT READ TO VETERAN)
   - Internal talk track for our team only.
   - If mentalHealthRisk is true, tell the caller to escalate to wellness/safety support immediately after the call.
STYLE RULES:
- Use second person ("you") when talking to the veteran.
- Use first person ("I / we") for us.
- Keep it human, not robotic.
- No fluff, no hype, no begging.
OUTPUT FORMAT:
Return plain text in 5 labeled sections, like:
CALL OPENER:
[script here]
CORE CONVERSATION POINTS:
- [bullet 1]
- [bullet 2]
...
COMPLIANCE DISCLOSURE (READ WORD FOR WORD):
"[disclosure line 1]"
"[disclosure line 2]"
NEXT STEP CTA:
[one instruction]
INTERNAL NOTES FOR CALLER (DO NOT READ TO VETERAN):
[internal notes]
Do not add any other sections.
Do not output JSON.
Do not break character.`;

    const userPrompt = `Generate a compliant phone script for:
Veteran Name: ${veteranName}
Module: ${module}
Status Summary: ${statusSummary || 'General inquiry'}
Safety Flags: ${JSON.stringify(safetyFlags || { mentalHealthRisk: false })}
Compliance: ${JSON.stringify(compliance || { isSDVOSB: true, respaSafe: true, noFeeSplit: true })}`;

    // Call Google Gemini integration
    const response = await fetch('/integrations/google-gemini-2-5-flash/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userPrompt
          }
        ]
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const generatedScript = data.choices?.[0]?.message?.content;

    if (!generatedScript) {
      throw new Error('No script generated from AI');
    }

    // Store in database
    if (userId) {
      const timestamp = new Date().toISOString();
      await sql`
        INSERT INTO generated_scripts (user_id, script_type, script_content, input_data, created_at)
        VALUES (${userId}, 'telemarketer', ${generatedScript}, ${JSON.stringify({
          veteranName,
          module,
          statusSummary,
          safetyFlags,
          compliance
        })}, ${timestamp})
      `;

      // Log user activity
      await sql`
        INSERT INTO user_activities (user_id, module_name, activity_type, activity_data, created_at)
        VALUES (${userId}, 'Telemarketer', 'script_generated', ${JSON.stringify({
          veteranName,
          module
        })}, ${timestamp})
      `;
    }

    return Response.json({ 
      script: generatedScript,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Script generation error:', error);
    return Response.json({ 
      error: 'Failed to generate script. Please try again.' 
    }, { status: 500 });
  }
}