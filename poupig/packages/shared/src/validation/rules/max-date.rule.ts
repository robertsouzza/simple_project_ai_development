import { ValidationRule } from '../validation-rule.interface';
import { toDate } from '../rule.utils';

export class MaxDateRule implements ValidationRule {
  constructor(private readonly max: Date) {}

  validate(value: unknown): string | null {
    const date = toDate(value);
    if (date === null || date.getTime() > this.max.getTime()) {
      return 'max.date';
    }
    return null;
  }
}
