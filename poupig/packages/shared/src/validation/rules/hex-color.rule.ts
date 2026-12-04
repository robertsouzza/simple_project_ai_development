import { ValidationRule } from '../validation-rule.interface';

const HEX_COLOR = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export class HexColorRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !HEX_COLOR.test(value)) {
      return 'invalid.hex.color';
    }
    return null;
  }
}
