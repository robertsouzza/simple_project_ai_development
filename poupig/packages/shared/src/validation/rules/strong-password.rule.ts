import { ValidationRule } from '../validation-rule.interface';

export interface StrongPasswordOptions {
  readonly minLength?: number;
  readonly requireUpper?: boolean;
  readonly requireLower?: boolean;
  readonly requireNumber?: boolean;
  readonly requireSpecial?: boolean;
}

const SPECIAL = /[!@#$%^&*()\-_=+[\]{};:'",.<>/?\\|`~]/;

export class StrongPasswordRule implements ValidationRule {
  private readonly minLength: number;
  private readonly requireUpper: boolean;
  private readonly requireLower: boolean;
  private readonly requireNumber: boolean;
  private readonly requireSpecial: boolean;

  constructor(options: StrongPasswordOptions = {}) {
    this.minLength = options.minLength ?? 8;
    this.requireUpper = options.requireUpper ?? true;
    this.requireLower = options.requireLower ?? true;
    this.requireNumber = options.requireNumber ?? true;
    this.requireSpecial = options.requireSpecial ?? true;
  }

  validate(value: unknown): string | null {
    if (typeof value !== 'string' || value.length < this.minLength) {
      return 'weak.password';
    }
    if (this.requireUpper && !/[A-Z]/.test(value)) return 'weak.password';
    if (this.requireLower && !/[a-z]/.test(value)) return 'weak.password';
    if (this.requireNumber && !/\d/.test(value)) return 'weak.password';
    if (this.requireSpecial && !SPECIAL.test(value)) return 'weak.password';
    return null;
  }
}
