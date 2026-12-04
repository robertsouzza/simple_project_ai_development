import { ValidationRule } from '../validation-rule.interface';

export class UrlRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string') return 'invalid.url';
    try {
      const url = new URL(value);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        return 'invalid.url';
      }
      return null;
    } catch {
      return 'invalid.url';
    }
  }
}
