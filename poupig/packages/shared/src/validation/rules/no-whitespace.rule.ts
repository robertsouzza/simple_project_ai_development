import { ValidationRule } from '../validation-rule.interface';

export class NoWhitespaceRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || /\s/.test(value)) {
      return 'has.whitespace';
    }
    return null;
  }
}
