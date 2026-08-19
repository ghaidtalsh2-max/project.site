import { LLMAdapter, LLMError, LLMMessage, LLMOptions } from './types';

export class AnthropicAdapter implements LLMAdapter {
  public providerName = 'anthropic';
  private apiKey: string;
  private model: string;

  constructor(apiKey?: string, model = 'claude-3-5-sonnet-20241022') {
    this.apiKey = apiKey || process.env.LLM_API_KEY || '';
    this.model = process.env.ANTHROPIC_MODEL || model;
  }

  private validateKey(): void {
    if (!this.apiKey || this.apiKey.trim() === '') {
      throw new LLMError(
        'Anthropic API key is not configured. Please set LLM_API_KEY in your .env file.',
        'MISSING_API_KEY',
        'anthropic',
        503
      );
    }
  }

  async generateText(messages: LLMMessage[], options?: LLMOptions): Promise<string> {
    this.validateKey();

    const systemMessage = messages.find((m) => m.role === 'system')?.content || options?.systemPrompt;
    const conversationMessages = messages
      .filter((m) => m.role !== 'system')
      .map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content,
      }));

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: this.model,
          system: systemMessage,
          messages: conversationMessages,
          max_tokens: options?.maxTokens ?? 2048,
          temperature: options?.temperature ?? 0.7,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new LLMError(err?.error?.message || `Anthropic error ${res.status}`, 'PROVIDER_ERROR', 'anthropic', res.status);
      }

      const data = await res.json();
      return data.content?.[0]?.text || '';
    } catch (err: any) {
      if (err instanceof LLMError) throw err;
      throw new LLMError(`Anthropic API error: ${err.message}`, 'PROVIDER_ERROR', 'anthropic', 500);
    }
  }

  async generateJSON<T>(messages: LLMMessage[], schemaDescription?: string, options?: LLMOptions): Promise<T> {
    const raw = await this.generateText(messages, {
      ...options,
      systemPrompt:
        (options?.systemPrompt || '') +
        `\n\nReturn strictly valid JSON only. No extra text or preamble.${schemaDescription ? `\nTarget JSON schema:\n${schemaDescription}` : ''}`,
      temperature: options?.temperature ?? 0.2,
    });

    let clean = raw.trim();
    if (clean.startsWith('```json')) clean = clean.replace(/^```json\s*/i, '').replace(/\s*```$/, '');
    else if (clean.startsWith('```')) clean = clean.replace(/^```\s*/, '').replace(/\s*```$/, '');

    try {
      return JSON.parse(clean) as T;
    } catch (e: any) {
      throw new LLMError(`Failed to parse Anthropic JSON: ${e.message}`, 'INVALID_JSON', 'anthropic', 500);
    }
  }
}
