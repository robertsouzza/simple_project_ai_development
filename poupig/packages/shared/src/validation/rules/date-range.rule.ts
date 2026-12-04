import { ValidationRule } from '../validation-rule.interface';
import { toDate } from '../rule.utils';

export class DateRangeRule implements ValidationRule {
  constructor(
    private readonly min: Date,
    private readonly max: Date
  ) {}

  validate(value: unknown): string | null {
    const date = toDate(value);
    if (
      date === null ||
      date.getTime() < this.min.getTime() ||
      date.getTime() > this.max.getTime()
    ) {
      return 'date.out.of.range';
    }
    return null;
  }
}
