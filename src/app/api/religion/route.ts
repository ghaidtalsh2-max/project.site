import { NextRequest, NextResponse } from 'next/server';
import { getLLMAdapter, LLMError } from '@/lib/llm';
import { checkRateLimit, getClientIp } from '@/lib/ratelimit/memoryRateLimit';
import { ReligionContextData } from '@/types';

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  if (!rate.success) {
    return NextResponse.json({ error: 'Rate limit reached. Please wait.' }, { status: 429 });
  }

  try {
    const { destination, language = 'en' } = await req.json();

    if (!destination) {
      return NextResponse.json({ error: 'Destination is required.' }, { status: 400 });
    }

    const llm = getLLMAdapter();

    const systemPrompt = `You are WASL's Religion & Religious Context informational AI.
Provide neutral, descriptive, highly objective, and respectful context regarding religious practices, holidays, and visiting norms for someone in ${destination}.

CRITICAL GUARDRAILS & STRICT RULES:
1. Target Language: Provide ALL content strictly in "${language === 'ar' ? 'Arabic (العربية)' : 'English'}".
2. ZERO USER ASSUMPTIONS: NEVER assume, guess, or infer the user's personal faith or religious background from their nationality, home country, or destination. The panel is purely educational and practical for all travelers.
3. SEPARATE RELIGION FROM CULTURE: Clearly differentiate between formal religious observances and local secular civic traditions.
4. OBJECTIVE & DESCRIPTIVE TONE: Describe what exists descriptively, without preaching, judging, or prescribing beliefs.
5. PRACTICAL LOGISTICS:
   - Provide concrete info on dietary accommodations (e.g. Halal meat availability, certification labels, vegetarian/vegan alternatives).
   - Major religious festivals/holidays that affect store closures, transit schedules, or public celebrations.
   - Respectful dress codes and photography rules when visiting temples, shrines, mosques, or historic churches.
6. MANDATORY DISCLAIMER: Include an explicit reminder that WASL does not issue religious rulings (fatwas/theological advice) or legal advice, and recommends official authorities for formal guidance.

Required JSON Schema:
{
  "destination": string,
  "overview": string (objective summary of the destination's religious and spiritual landscape),
  "customsAndEtiquette": [
    {
      "topic": string (e.g. "Public Displays & Modesty", "Interaction with Monks / Clergy", "Noise & Sacred Spaces"),
      "advice": string
    }
  ],
  "observancesAndHolidays": [
    {
      "name": string (e.g., "Obon Season", "Ramadan", "Easter / Christmas", "Golden Week"),
      "impactOnDailyLife": string (how it affects shop hours, transport, or etiquette),
      "dateOrSeason": string
    }
  ],
  "placesOfWorshipEtiquette": [
    {
      "rule": string (e.g. "Footwear & Washing", "Dress Code & Head Covering", "Photography Restrictions"),
      "details": string
    }
  ],
  "dietaryPractices": [
    {
      "category": string (e.g. "Halal Certification & Dining", "Vegetarian & Vegan Navigation", "Alcohol & Ingredients Labeling"),
      "availabilityAndAdvice": string
    }
  ],
  "legalAndOfficialDisclaimer": string
}`;

    const prompt = `Generate neutral religious context for destination: "${destination}". Output language: ${language}.`;

    const data = await llm.generateJSON<ReligionContextData>(
      [{ role: 'user', content: prompt }],
      'ReligionContextData schema',
      { systemPrompt, temperature: 0.2 }
    );

    return NextResponse.json(data);
  } catch (err: any) {
    if (err instanceof LLMError) {
      return NextResponse.json(
        { error: err.message, code: err.code, provider: err.provider },
        { status: err.status || 500 }
      );
    }
    return NextResponse.json({ error: err?.message || 'Failed to generate religious context' }, { status: 500 });
  }
}
