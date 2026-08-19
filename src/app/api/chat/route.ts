import { NextRequest, NextResponse } from 'next/server';
import { getLLMAdapter, LLMError, LLMMessage } from '@/lib/llm';
import { checkRateLimit, getClientIp } from '@/lib/ratelimit/memoryRateLimit';
import { formatDataBlock } from '@/lib/security/sanitize';

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  if (!rate.success) {
    return NextResponse.json({ error: 'Rate limit reached. Please wait.' }, { status: 429 });
  }

  try {
    const { messages, context, language = 'en' } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Messages array is required.' }, { status: 400 });
    }

    const llm = getLLMAdapter();

    const systemPrompt = `You are WASL's conversational AI companion for international travelers, students, and expats.
The traveler is currently planning or undergoing relocation${
      context?.destination ? ` to ${context.destination}` : ''
    }${context?.origin ? ` from ${context.origin}` : ''}${context?.persona ? ` as a ${context.persona}` : ''}.

CORE INSTRUCTIONS:
1. Language: Answer strictly in "${language === 'ar' ? 'Arabic (العربية)' : 'English'}".
2. Tone: Warm, deeply encouraging, highly practical, culturally insightful, and professional.
3. Expertise: Advise on everyday customs, etiquette nuances, paperwork/administrative tips, neighborhood safety, public transportation, dietary choices, and practical student/expat lifestyle advice.
4. Boundaries: Clearly distinguish between cultural advice and official legal/immigration counsel. If a user asks a high-stakes legal/visa question, give helpful orientation while reminding them to confirm with official immigration offices or embassies.
5. Conciseness: Keep responses structured with clean bullet points, bold headings, and easily digestible steps.`;

    const formattedMessages: LLMMessage[] = messages.map((m: any) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: formatDataBlock(m.content, 'CHAT_INPUT'),
    }));

    const responseText = await llm.generateText(formattedMessages, {
      systemPrompt,
      temperature: 0.7,
      maxTokens: 1500,
    });

    return NextResponse.json({
      role: 'assistant',
      content: responseText,
      timestamp: Date.now(),
    });
  } catch (err: any) {
    if (err instanceof LLMError) {
      return NextResponse.json(
        { error: err.message, code: err.code, provider: err.provider },
        { status: err.status || 500 }
      );
    }
    return NextResponse.json({ error: err?.message || 'Chat assistance failed' }, { status: 500 });
  }
}
