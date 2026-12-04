import { ValidationRule } from '../validation-rule.interface';

export class MinItemsRule implements ValidationRule {
  constructor(private readonly min: number) {}

  validate(value: unknown): string | null {
    if (!Array.isArray(value) || value.length < this.min) {
      return 'min.items';
    }
    return null;
  }
}
