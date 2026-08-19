import { LLMAdapter, LLMError, LLMMessage, LLMOptions } from './types';

export class OpenAIAdapter implements LLMAdapter {
  public providerName = 'openai';
  private apiKey: string;
  private model: string;

  constructor(apiKey?: string, model = 'gpt-4o-mini') {
    this.apiKey = apiKey || process.env.LLM_API_KEY || '';
    this.model = process.env.OPENAI_MODEL || model;
  }

  private validateKey(): void {
    if (!this.apiKey || this.apiKey.trim() === '') {
      throw new LLMError(
        'OpenAI API key is not configured. Please set LLM_API_KEY in your .env file.',
        'MISSING_API_KEY',
        'openai',
        503
      );
    }
  }

  async generateText(messages: LLMMessage[], options?: LLMOptions): Promise<string> {
    this.validateKey();

    const formattedMessages = [...messages];
    if (options?.systemPrompt && !formattedMessages.some((m) => m.role === 'system')) {
      formattedMessages.unshift({ role: 'system', content: options.systemPrompt });
    }

    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages: formattedMessages,
          temperature: options?.temperature ?? 0.7,
          max_tokens: options?.maxTokens ?? 2048,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        if (res.status === 429) {
          throw new LLMError('OpenAI rate limit exceeded.', 'RATE_LIMITED', 'openai', 429);
        }
        throw new LLMError(err?.error?.message || `OpenAI error ${res.status}`, 'PROVIDER_ERROR', 'openai', res.status);
      }

      const data = await res.json();
      return data.choices?.[0]?.message?.content || '';
    } catch (err: any) {
      if (err instanceof LLMError) throw err;
      throw new LLMError(`OpenAI API call failed: ${err.message}`, 'PROVIDER_ERROR', 'openai', 500);
    }
  }

  async generateJSON<T>(messages: LLMMessage[], schemaDescription?: string, options?: LLMOptions): Promise<T> {
    this.validateKey();

    const formattedMessages = [...messages];
    const systemInstruction =
      (options?.systemPrompt || '') +
      `\n\nReturn strictly valid JSON matching the requested structure.${schemaDescription ? `\nSchema:\n${schemaDescription}` : ''}`;

    formattedMessages.unshift({ role: 'system', content: systemInstruction });

    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages: formattedMessages,
          temperature: options?.temperature ?? 0.2,
          response_format: { type: 'json_object' },
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new LLMError(err?.error?.message || `OpenAI error ${res.status}`, 'PROVIDER_ERROR', 'openai', res.status);
      }

      const data = await res.json();
      const content = data.choices?.[0]?.message?.content || '{}';
      return JSON.parse(content) as T;
    } catch (err: any) {
      if (err instanceof LLMError) throw err;
      throw new LLMError(`OpenAI JSON call failed: ${err.message}`, 'PROVIDER_ERROR', 'openai', 500);
    }
  }
}
