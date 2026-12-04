import { ValidationRule } from '../validation-rule.interface';
import { toDate } from '../rule.utils';

export class PastDateRule implements ValidationRule {
  validate(value: unknown): string | null {
    const date = toDate(value);
    if (date === null || date.getTime() >= Date.now()) {
      return 'date.not.past';
    }
    return null;
  }
}
