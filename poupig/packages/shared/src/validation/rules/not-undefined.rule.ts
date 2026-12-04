import { ValidationRule } from '../validation-rule.interface';

export class NotUndefinedRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (value === undefined) return 'undefined.not.allowed';
    return null;
  }
}
