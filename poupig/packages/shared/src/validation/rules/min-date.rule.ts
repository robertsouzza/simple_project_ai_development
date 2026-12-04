import { ValidationRule } from '../validation-rule.interface';
import { toDate } from '../rule.utils';

export class MinDateRule implements ValidationRule {
  constructor(private readonly min: Date) {}

  validate(value: unknown): string | null {
    const date = toDate(value);
    if (date === null || date.getTime() < this.min.getTime()) {
      return 'min.date';
    }
    return null;
  }
}
