import { ValidationRule } from '../validation-rule.interface';

export class NotEqualsRule implements ValidationRule {
  constructor(private readonly forbidden: unknown) {}

  validate(value: unknown): string | null {
    if (value === this.forbidden) return 'forbidden.value';
    return null;
  }
}
