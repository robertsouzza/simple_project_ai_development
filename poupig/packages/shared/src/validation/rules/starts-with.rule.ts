import { ValidationRule } from '../validation-rule.interface';

export class StartsWithRule implements ValidationRule {
  constructor(private readonly prefix: string) {}

  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !value.startsWith(this.prefix)) {
      return 'invalid.prefix';
    }
    return null;
  }
}
