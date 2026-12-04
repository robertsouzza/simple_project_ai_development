import { ValidationRule } from '../validation-rule.interface';

export class UpperCaseRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !/^[A-Z]+$/.test(value)) {
      return 'not.uppercase';
    }
    return null;
  }
}
