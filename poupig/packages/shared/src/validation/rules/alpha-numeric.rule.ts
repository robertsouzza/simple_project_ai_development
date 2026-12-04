import { ValidationRule } from '../validation-rule.interface';

export class AlphaNumericRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !/^[a-zA-Z0-9]+$/.test(value)) {
      return 'invalid.alphanumeric';
    }
    return null;
  }
}
