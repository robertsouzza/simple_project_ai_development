import { ValidationRule } from '../validation-rule.interface';

export class EqualsRule implements ValidationRule {
  constructor(private readonly expected: unknown) {}

  validate(value: unknown): string | null {
    if (value !== this.expected) return 'not.equal';
    return null;
  }
}
