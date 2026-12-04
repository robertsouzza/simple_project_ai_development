import { ValidationRule } from '../validation-rule.interface';

const SPECIAL = /[!@#$%^&*()\-_=+[\]{};:'",.<>/?\\|`~]/;

export class HasSpecialCharRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !SPECIAL.test(value)) {
      return 'missing.special';
    }
    return null;
  }
}
