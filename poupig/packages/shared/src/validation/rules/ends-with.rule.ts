import { ValidationRule } from '../validation-rule.interface';

export class EndsWithRule implements ValidationRule {
  constructor(private readonly suffix: string) {}

  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !value.endsWith(this.suffix)) {
      return 'invalid.suffix';
    }
    return null;
  }
}
