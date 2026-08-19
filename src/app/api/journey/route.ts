import { NextRequest, NextResponse } from 'next/server';
import { getLLMAdapter, LLMError } from '@/lib/llm';
import { checkRateLimit, getClientIp } from '@/lib/ratelimit/memoryRateLimit';
import { formatDataBlock } from '@/lib/security/sanitize';
import { TravelIntent } from '@/types';
import { resolveCoordinates } from '@/lib/themes/destinations';

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  if (!rate.success) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Please wait a moment.', retryAfter: rate.retryAfter },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfter) } }
    );
  }

  try {
    const body = await req.json();
    const { userInput, language = 'en', existingContext } = body;

    if (!userInput || typeof userInput !== 'string' || userInput.trim().length === 0) {
      return NextResponse.json({ error: 'User input text is required.' }, { status: 400 });
    }

    const llm = getLLMAdapter();

    const systemPrompt = `You are WASL (وصل), the premier AI relocation and travel companion.
Your mission is to parse the user's natural language description of their travel or relocation situation.

CRITICAL GUIDELINES:
1. Target Language: Output all human-readable summaries, questions, and descriptions in "${language === 'ar' ? 'Arabic (العربية)' : 'English'}".
2. Intent Extraction: Extract Origin country/city, Destination country/city, Persona (e.g. student, expat worker, tourist, digital nomad, family relocation), Duration, and specific Interests or concerns.
3. Adaptive Clarification: If critical details (like specific city or duration or housing status) are missing or would significantly improve the journey plan, set needsClarification to true and generate 2-3 concise, helpful multiple-choice or short-input clarifying questions. If the user has already provided sufficient information, set needsClarification to false.
4. Comprehensive Journey Plan: Always generate a personalized journey plan with overview, key chronological phases (e.g., Pre-departure, Arrival week, Month 1 settlement), and essential arrival checklist items (with urgency levels: urgent, recommended, optional).
5. Neutrality: Do NOT make assumptions about religion or political beliefs based solely on nationality.

JSON Schema format:
{
  "origin": {
    "name": string (e.g. "Riyadh, Saudi Arabia" or "Saudi Arabia"),
    "country": string,
    "city": string
  },
  "destination": {
    "name": string (e.g. "Tokyo, Japan" or "Japan"),
    "country": string,
    "city": string,
    "countryCode": string (2-letter ISO code like "JP", "TR", "GB", "SA", "KR", "FR", "US")
  },
  "persona": string (e.g. "Graduate Student", "Software Engineer", "Exchange Student"),
  "duration": string (e.g. "1 Year", "6 Months", "2 Weeks"),
  "interests": string[] (e.g. ["Student Housing", "Halal Dining", "Public Transport", "Academic Visa"]),
  "needsClarification": boolean,
  "clarifyingQuestions": [
    {
      "id": string,
      "question": string,
      "options": string[],
      "type": "single" | "multiple" | "text",
      "category": string
    }
  ],
  "confidence": number (0 to 100),
  "summary": string (1-2 sentences summarizing the extracted plan),
  "journeyPlan": {
    "destinationName": string,
    "countryName": string,
    "countryCode": string,
    "tagline": string,
    "overview": string,
    "keyPhases": [
      {
        "phase": string,
        "timing": string,
        "description": string,
        "tips": string[]
      }
    ],
    "checklist": [
      {
        "id": string,
        "item": string,
        "priority": "urgent" | "recommended" | "optional",
        "category": string
      }
    ]
  }
}`;

    const promptMessage = `User Input to Analyze:\n${formatDataBlock(userInput, 'USER_TRAVEL_DESCRIPTION')}${
      existingContext ? `\n\nExisting Conversation/Clarification Context:\n${JSON.stringify(existingContext)}` : ''
    }`;

    const parsed = await llm.generateJSON<TravelIntent>(
      [{ role: 'user', content: promptMessage }],
      'TravelIntent schema with origin, destination, persona, duration, clarifyingQuestions, and journeyPlan',
      { systemPrompt, temperature: 0.2 }
    );

    // Compute coordinates for origin and destination for globe animation
    const originCoords = resolveCoordinates(parsed.origin?.city || parsed.origin?.country || parsed.origin?.name || 'Riyadh');
    const destCoords = resolveCoordinates(
      parsed.destination?.city || parsed.destination?.country || parsed.destination?.name || 'Tokyo'
    );

    if (parsed.origin) {
      parsed.origin.coordinates = originCoords;
    }
    if (parsed.destination) {
      parsed.destination.coordinates = destCoords;
    }

    return NextResponse.json(parsed);
  } catch (err: any) {
    if (err instanceof LLMError) {
      return NextResponse.json(
        {
          error: err.message,
          code: err.code,
          provider: err.provider,
        },
        { status: err.status || 500 }
      );
    }
    return NextResponse.json({ error: err?.message || 'Failed to process travel intent' }, { status: 500 });
  }
}
