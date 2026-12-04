import { ValidationRule } from '../validation-rule.interface';

const RG = /^[0-9]{7,9}[0-9xX]?$/;

export class RgRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string') return 'invalid.rg';
    const cleaned = value.replace(/[.\-\s]/g, '');
    if (!RG.test(cleaned)) return 'invalid.rg';
    return null;
  }
}
