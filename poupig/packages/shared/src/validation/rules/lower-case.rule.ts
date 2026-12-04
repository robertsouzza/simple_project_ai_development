import { ValidationRule } from '../validation-rule.interface';

export class LowerCaseRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !/^[a-z]+$/.test(value)) {
      return 'not.lowercase';
    }
    return null;
  }
}
