import { ValidationRule } from '../validation-rule.interface';

export class RangeValueRule implements ValidationRule {
  constructor(
    private readonly min: number,
    private readonly max: number
  ) {}

  validate(value: unknown): string | null {
    if (
      typeof value !== 'number' ||
      Number.isNaN(value) ||
      value < this.min ||
      value > this.max
    ) {
      return 'range.value';
    }
    return null;
  }
}
