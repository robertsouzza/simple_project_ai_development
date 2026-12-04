import { ValidationRule } from '../validation-rule.interface';

const WEIGHTS_1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const WEIGHTS_2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

export class CnpjRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string') return 'invalid.cnpj';
    const digits = value.replace(/\D/g, '');
    if (digits.length !== 14) return 'invalid.cnpj';
    if (/^(\d)\1{13}$/.test(digits)) return 'invalid.cnpj';

    const check = (weights: readonly number[]): number => {
      const sum = weights.reduce(
        (acc, w, i) => acc + parseInt(digits[i]!, 10) * w,
        0
      );
      const rest = sum % 11;
      return rest < 2 ? 0 : 11 - rest;
    };

    if (check(WEIGHTS_1) !== parseInt(digits[12]!, 10)) return 'invalid.cnpj';
    if (check(WEIGHTS_2) !== parseInt(digits[13]!, 10)) return 'invalid.cnpj';
    return null;
  }
}
