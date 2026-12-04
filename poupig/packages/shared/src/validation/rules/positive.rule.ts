import { ValidationRule } from '../validation-rule.interface';

export class PositiveRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'number' || Number.isNaN(value) || value <= 0) {
      return 'not.positive';
    }
    return null;
  }
}
