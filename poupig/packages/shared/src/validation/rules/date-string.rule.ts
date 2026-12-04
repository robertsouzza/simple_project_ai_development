import { ValidationRule } from '../validation-rule.interface';

const ISO_8601 =
  /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?$/;

export class DateStringRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !ISO_8601.test(value)) {
      return 'invalid.date.string';
    }
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return 'invalid.date.string';
    return null;
  }
}
