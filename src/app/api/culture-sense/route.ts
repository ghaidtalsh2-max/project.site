import { NextRequest, NextResponse } from 'next/server';
import { getLLMAdapter, LLMError } from '@/lib/llm';
import { checkRateLimit, getClientIp } from '@/lib/ratelimit/memoryRateLimit';
import { CultureSenseData } from '@/types';

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  if (!rate.success) {
    return NextResponse.json({ error: 'Rate limit reached. Please wait.' }, { status: 429 });
  }

  try {
    const { destination, persona, language = 'en' } = await req.json();

    if (!destination) {
      return NextResponse.json({ error: 'Destination is required.' }, { status: 400 });
    }

    const llm = getLLMAdapter();

    const systemPrompt = `You are WASL's Culture Sense AI engine.
Provide deep, respectful, highly practical, and nuanced cultural orientation for someone traveling or relocating to ${destination}${
      persona ? ` as a ${persona}` : ''
    }.

CRITICAL GUARDRAILS:
1. Target Language: Provide ALL content, titles, dos/donts, and explanations strictly in "${
      language === 'ar' ? 'Arabic (العربية)' : 'English'
    }".
2. Non-Stereotypical: Avoid crude generalizations or tourist stereotypes. Focus on genuine sociological norms, unwritten workplace/university etiquette, public transit behavior, interpersonal boundaries, and indirect vs direct communication styles.
3. Distinguish Culture from Religion: Clearly focus on social customs, civic expectations, and cultural patterns rather than religious theology.
4. Actionable: Give practical, real-world examples of what to do and what to avoid.
5. Mandatory Disclaimer: Provide a clear notice that this is cultural orientation, not immigration/legal advice.

Required JSON Schema:
{
  "destination": string,
  "overview": string (concise cultural snapshot),
  "keyPillars": [
    {
      "title": string,
      "description": string,
      "icon": string (e.g., "Sparkles", "Users", "Shield", "Clock", "Heart")
    }
  ],
  "socialEtiquette": [
    {
      "category": string (e.g. "Public Spaces & Transit", "Dining & Hospitality", "Gifting & Reciprocity", "Greeting & Personal Space"),
      "dos": string[] (3 specific recommended behaviors),
      "donts": string[] (3 common inadvertent faux pas to avoid),
      "reasoning": string (the underlying cultural rationale)
    }
  ],
  "communicationNuances": [
    {
      "topic": string (e.g. "High vs Low Context", "Expressing Disagreement / 'No'", "Formality & Hierarchy"),
      "guide": string,
      "context": string
    }
  ],
  "workAndStudyNorms": [
    {
      "area": string (e.g. "Punctuality & Deadlines", "Professor / Manager Interaction", "Group Dynamics"),
      "advice": string
    }
  ],
  "disclaimer": string
}`;

    const prompt = `Generate comprehensive Culture Sense insights for destination: "${destination}". User Persona: "${
      persona || 'International Traveler / Expat'
    }". Language: ${language}.`;

    const data = await llm.generateJSON<CultureSenseData>(
      [{ role: 'user', content: prompt }],
      'CultureSenseData schema',
      { systemPrompt, temperature: 0.3 }
    );

    return NextResponse.json(data);
  } catch (err: any) {
    if (err instanceof LLMError) {
      return NextResponse.json(
        { error: err.message, code: err.code, provider: err.provider },
        { status: err.status || 500 }
      );
    }
    return NextResponse.json({ error: err?.message || 'Failed to generate Culture Sense' }, { status: 500 });
  }
}
