import { ValidationRule } from '../validation-rule.interface';

export class TrimRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || value !== value.trim()) {
      return 'untrimmed';
    }
    return null;
  }
}
