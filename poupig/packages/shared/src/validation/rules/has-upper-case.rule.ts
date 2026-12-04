import { ValidationRule } from '../validation-rule.interface';

export class HasUpperCaseRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !/[A-Z]/.test(value)) {
      return 'missing.uppercase';
    }
    return null;
  }
}
