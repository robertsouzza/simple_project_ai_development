import { ValidationRule } from '../validation-rule.interface';

export class NotNullRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (value === null) return 'null.not.allowed';
    return null;
  }
}
