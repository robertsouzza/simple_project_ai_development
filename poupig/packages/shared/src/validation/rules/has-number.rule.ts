import { ValidationRule } from '../validation-rule.interface';

export class HasNumberRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !/\d/.test(value)) {
      return 'missing.number';
    }
    return null;
  }
}
