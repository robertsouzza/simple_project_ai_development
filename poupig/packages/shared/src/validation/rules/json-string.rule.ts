import { ValidationRule } from '../validation-rule.interface';

export class JsonStringRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string') return 'invalid.json';
    try {
      JSON.parse(value);
      return null;
    } catch {
      return 'invalid.json';
    }
  }
}
