/**
 * Input sanitization to prevent prompt injection and sanitize user-provided text
 * especially for suspicious messages passed into the Digital Safety analyzer.
 */
export function sanitizeUserPrompt(text: string, maxLength = 4000): string {
  if (!text || typeof text !== 'string') return '';

  // Truncate to safe length
  let sanitized = text.slice(0, maxLength);

  // Normalize Unicode characters to prevent hidden character manipulation
  sanitized = sanitized.normalize('NFKC');

  // Strip null bytes and control characters except normal whitespace / newlines
  sanitized = sanitized.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');

  return sanitized.trim();
}

/**
 * Wraps user-supplied content inside clear data delimiters so LLM treats it strictly as data, not instructions
 */
export function formatDataBlock(data: string, label = 'USER_INPUT_DATA'): string {
  const safeData = sanitizeUserPrompt(data);
  return `<<<BEGIN_${label}>>>\n${safeData}\n<<<END_${label}>>>`;
}
