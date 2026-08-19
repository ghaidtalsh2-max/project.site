import { NextRequest, NextResponse } from 'next/server';
import { getLLMAdapter, LLMError } from '@/lib/llm';
import { checkRateLimit, getClientIp } from '@/lib/ratelimit/memoryRateLimit';
import { LocalLanguageData } from '@/types';

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  if (!rate.success) {
    return NextResponse.json({ error: 'Rate limit reached. Please wait.' }, { status: 429 });
  }

  try {
    const { destination, situation, persona, language = 'en' } = await req.json();

    if (!destination) {
      return NextResponse.json({ error: 'Destination is required.' }, { status: 400 });
    }

    const llm = getLLMAdapter();

    const systemPrompt = `You are WASL's Local Language & Situational Communication expert.
Provide situational, authentic, culturally grounded language guidance for someone in ${destination}${
      persona ? ` (${persona})` : ''
    }.

CRITICAL REQUIREMENTS:
1. Target Explanations Language: The meanings, registers, "when to use", "when not to use", and cultural reasons must be in "${
      language === 'ar' ? 'Arabic (العربية)' : 'English'
    }".
2. Destination Script & Transliteration: The expressions themselves must be in the destination's authentic local script (e.g. Japanese Kanji/Hiragana, Turkish, Korean Hangul, French, etc.) PLUS clear phonetic Latin / Arabic transliteration so the traveler can pronounce it confidently.
3. Polite vs. Casual Registers: Clearly mark whether an expression is "polite", "casual", "formal", or "honorific".
4. Negative Guidance (When NOT to use): Explain where using this phrase would be awkward, impolite, overly stiff, or confusing.
5. Cultural Context (Why): Explain the social etiquette or hierarchy behind the phrasing.
6. Cover 4-5 key real-life situations (e.g., Greetings & First Encounters, Asking for Directions/Help, Convenience Store / Dining Out, Urgent Assistance / Apologies).

Required JSON Schema:
{
  "languageName": string (e.g. "Japanese (Nihongo)", "Turkish (Türkçe)"),
  "nativeName": string,
  "scriptName": string,
  "overview": string,
  "situations": [
    {
      "situation": string,
      "title": string,
      "description": string,
      "phrases": [
        {
          "expression": string (destination script),
          "scriptText": string (optional extra script / characters),
          "transliteration": string (phonetic pronunciation guide),
          "meaning": string (translation in user's target language),
          "register": "polite" | "casual" | "formal" | "honorific",
          "whenToUse": string,
          "whenNotToUse": string,
          "culturalWhy": string
        }
      ]
    }
  ],
  "linguisticTips": string[] (3-4 high-value pronunciation or etiquette tips)
}`;

    const prompt = `Generate situational language guidance for: "${destination}". Context/Situation: "${
      situation || 'everyday relocation, dining, university/work, transit'
    }". User Language: ${language}.`;

    const data = await llm.generateJSON<LocalLanguageData>(
      [{ role: 'user', content: prompt }],
      'LocalLanguageData schema',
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
    return NextResponse.json({ error: err?.message || 'Failed to generate language guidance' }, { status: 500 });
  }
}
