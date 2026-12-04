import { ValidationRule } from '../validation-rule.interface';

export class PrecisionRule implements ValidationRule {
  constructor(private readonly maxDecimals: number) {}

  validate(value: unknown): string | null {
    if (typeof value !== 'number' || Number.isNaN(value)) {
      return 'max.precision';
    }
    const [, decimals = ''] = value.toString().split('.');
    if (decimals.length > this.maxDecimals) {
      return 'max.precision';
    }
    return null;
  }
}
