import { LLMAdapter, LLMError } from './types';
import { GeminiAdapter } from './gemini';
import { OpenAIAdapter } from './openai';
import { AnthropicAdapter } from './anthropic';

export * from './types';
export * from './gemini';
export * from './openai';
export * from './anthropic';

export function getLLMAdapter(): LLMAdapter {
  const provider = (process.env.LLM_PROVIDER || 'gemini').toLowerCase().trim();

  switch (provider) {
    case 'gemini':
    case 'google':
      return new GeminiAdapter();
    case 'openai':
      return new OpenAIAdapter();
    case 'anthropic':
    case 'claude':
      return new AnthropicAdapter();
    default:
      throw new LLMError(
        `Unsupported LLM provider "${provider}". Supported providers are "gemini", "openai", and "anthropic".`,
        'PROVIDER_ERROR',
        provider,
        400
      );
  }
}
