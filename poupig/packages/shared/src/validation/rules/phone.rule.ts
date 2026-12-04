import { ValidationRule } from '../validation-rule.interface';

const E164 = /^\+[1-9]\d{1,14}$/;

export class PhoneRule implements ValidationRule {
  constructor(private readonly pattern: RegExp = E164) {}

  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !this.pattern.test(value)) {
      return 'invalid.phone';
    }
    return null;
  }
}
