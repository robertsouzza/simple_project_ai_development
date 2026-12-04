import { ValidationRule } from '../validation-rule.interface';

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export class SlugRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !SLUG_REGEX.test(value)) {
      return 'invalid.slug';
    }
    return null;
  }
}
