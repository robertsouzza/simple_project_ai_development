import { ValidationRule } from '../validation-rule.interface';

export class NotInRule implements ValidationRule {
  private readonly forbidden: Set<unknown>;

  constructor(forbidden: readonly unknown[]) {
    this.forbidden = new Set(forbidden);
  }

  validate(value: unknown): string | null {
    if (this.forbidden.has(value)) return 'in.blacklist';
    return null;
  }
}
