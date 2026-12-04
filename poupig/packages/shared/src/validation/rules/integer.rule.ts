import { ValidationRule } from '../validation-rule.interface';

export class IntegerRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'number' || !Number.isInteger(value)) {
      return 'not.integer';
    }
    return null;
  }
}
