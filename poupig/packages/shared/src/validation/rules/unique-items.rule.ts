import { ValidationRule } from '../validation-rule.interface';

export class UniqueItemsRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (!Array.isArray(value)) return 'duplicate.items';
    if (new Set(value).size !== value.length) return 'duplicate.items';
    return null;
  }
}
