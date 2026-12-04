import { ValidationRule } from '../validation-rule.interface';

export class InRule implements ValidationRule {
  private readonly allowed: Set<unknown>;

  constructor(allowed: readonly unknown[]) {
    this.allowed = new Set(allowed);
  }

  validate(value: unknown): string | null {
    if (!this.allowed.has(value)) return 'not.in.list';
    return null;
  }
}
