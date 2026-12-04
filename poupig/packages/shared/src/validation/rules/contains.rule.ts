import { ValidationRule } from '../validation-rule.interface';

export class ContainsRule implements ValidationRule {
  constructor(private readonly substring: string) {}

  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !value.includes(this.substring)) {
      return 'missing.substring';
    }
    return null;
  }
}
