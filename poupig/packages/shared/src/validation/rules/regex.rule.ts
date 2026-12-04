import { ValidationRule } from '../validation-rule.interface';

export class RegexRule implements ValidationRule {
  constructor(
    private readonly pattern: RegExp,
    private readonly code: string = 'invalid.pattern'
  ) {}

  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !this.pattern.test(value)) {
      return this.code;
    }
    return null;
  }
}
