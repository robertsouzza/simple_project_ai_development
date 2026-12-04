import { ValidationRule } from '../validation-rule.interface';

const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;

export class TimeStringRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !TIME_REGEX.test(value)) {
      return 'invalid.time.string';
    }
    return null;
  }
}
