import { ValidationRule } from '../validation-rule.interface';

export class MaxItemsRule implements ValidationRule {
  constructor(private readonly max: number) {}

  validate(value: unknown): string | null {
    if (!Array.isArray(value) || value.length > this.max) {
      return 'max.items';
    }
    return null;
  }
}
