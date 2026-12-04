import { ValidationRule } from '../validation-rule.interface';

export class MaxValueRule implements ValidationRule {
  constructor(private readonly max: number) {}

  validate(value: unknown): string | null {
    if (typeof value !== 'number' || Number.isNaN(value) || value > this.max) {
      return 'max.value';
    }
    return null;
  }
}
