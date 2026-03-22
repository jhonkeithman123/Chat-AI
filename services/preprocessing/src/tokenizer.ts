export function tokenize(text: string): string[] {
  // Very small placeholder tokenizer — replace with real tokenizer
  return text.trim().split(/\s+/);
}

export function countTokens(text: string): number {
  return tokenize(text).length;
}
