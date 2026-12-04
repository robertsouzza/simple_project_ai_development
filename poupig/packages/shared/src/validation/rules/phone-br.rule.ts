import { ValidationRule } from '../validation-rule.interface';

export class PhoneBrRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string') return 'invalid.phone.br';
    const digits = value.replace(/\D/g, '');
    const local = digits.startsWith('55') ? digits.slice(2) : digits;
    if (local.length !== 10 && local.length !== 11) return 'invalid.phone.br';
    const ddd = parseInt(local.slice(0, 2), 10);
    if (ddd < 11 || ddd > 99) return 'invalid.phone.br';
    if (local.length === 11 && local[2] !== '9') return 'invalid.phone.br';
    return null;
  }
}
