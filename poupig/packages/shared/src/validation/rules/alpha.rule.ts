import { ValidationRule } from '../validation-rule.interface';

export class AlphaRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !/^[a-zA-Z]+$/.test(value)) {
      return 'invalid.alpha';
    }
    return null;
  }
}
