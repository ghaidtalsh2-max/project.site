export interface LLMMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface LLMOptions {
  temperature?: number;
  maxTokens?: number;
  responseFormat?: 'json' | 'text';
  systemPrompt?: string;
}

export class LLMError extends Error {
  public code: 'MISSING_API_KEY' | 'RATE_LIMITED' | 'PROVIDER_ERROR' | 'INVALID_JSON' | 'SAFETY_BLOCKED' | 'PROVIDER_UNAVAILABLE';
  public provider: string;
  public status?: number;

  constructor(
    message: string,
    code: 'MISSING_API_KEY' | 'RATE_LIMITED' | 'PROVIDER_ERROR' | 'INVALID_JSON' | 'SAFETY_BLOCKED' | 'PROVIDER_UNAVAILABLE',
    provider: string,
    status?: number
  ) {
    super(message);
    this.name = 'LLMError';
    this.code = code;
    this.provider = provider;
    this.status = status;
  }
}

export interface LLMAdapter {
  providerName: string;
  generateText(messages: LLMMessage[], options?: LLMOptions): Promise<string>;
  generateJSON<T>(messages: LLMMessage[], schemaDescription?: string, options?: LLMOptions): Promise<T>;
}
