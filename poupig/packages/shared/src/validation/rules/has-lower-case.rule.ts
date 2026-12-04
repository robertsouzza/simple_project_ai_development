import { ValidationRule } from '../validation-rule.interface';

export class HasLowerCaseRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !/[a-z]/.test(value)) {
      return 'missing.lowercase';
    }
    return null;
  }
}
