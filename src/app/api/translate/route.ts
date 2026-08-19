import { NextRequest, NextResponse } from 'next/server';
import { getLLMAdapter, LLMError } from '@/lib/llm';
import { checkRateLimit, getClientIp } from '@/lib/ratelimit/memoryRateLimit';
import { formatDataBlock } from '@/lib/security/sanitize';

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
    const { text, destination } = body;

    if (!text || typeof text !== 'string' || !text.trim()) {
      return NextResponse.json({ error: 'Text is required for translation.' }, { status: 400 });
    }

    const llm = getLLMAdapter();

    const systemPrompt = `You are WASL's intelligent culturally-aware real-time translator.
Translate the user's input phrase into the official/primary language spoken in ${destination || 'the target destination'}.

Return a JSON object with:
1. "translation": accurate, natural translation in the target language scripts/characters.
2. "pronunciation": clear phonetic pronunciation / romanization / transliteration (e.g. Romaji, Pinyin, or easy Latin phonetic guide).
3. "tone": nuance/register explanation (e.g., "Polite formal - appropriate for shopkeepers and strangers", "Casual - use with friends").
4. "context": brief advice on cultural context or when to use / avoid this phrase.
5. "targetLanguage": 2-letter language code or language name (e.g. "ja", "tr", "ar", "fr").

JSON format:
{
  "translation": string,
  "pronunciation": string,
  "tone": string,
  "context": string,
  "targetLanguage": string
}`;

    const promptMessage = `Destination: ${destination || 'Japan'}\nText to translate: ${formatDataBlock(text, 'TRANSLATION_INPUT')}`;

    const parsed = await llm.generateJSON<{
      translation: string;
      pronunciation: string;
      tone: string;
      context: string;
      targetLanguage: string;
    }>(
      [{ role: 'user', content: promptMessage }],
      'Translation schema with translation, pronunciation, tone, context, targetLanguage',
      { systemPrompt, temperature: 0.1 }
    );

    return NextResponse.json(parsed);
  } catch (err: any) {
    if (err instanceof LLMError) {
      return NextResponse.json(
        { error: err.message, code: err.code },
        { status: err.status || 500 }
      );
    }
    return NextResponse.json({ error: err?.message || 'Failed to translate' }, { status: 500 });
  }
}
