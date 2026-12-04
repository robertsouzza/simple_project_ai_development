import { ValidationRule } from '../validation-rule.interface';

export class CpfRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string') return 'invalid.cpf';
    const digits = value.replace(/\D/g, '');
    if (digits.length !== 11) return 'invalid.cpf';
    if (/^(\d)\1{10}$/.test(digits)) return 'invalid.cpf';

    const check = (end: number, weightStart: number): number => {
      let sum = 0;
      for (let i = 0; i < end; i++) {
        sum += parseInt(digits[i]!, 10) * (weightStart - i);
      }
      const rest = (sum * 10) % 11;
      return rest === 10 ? 0 : rest;
    };

    if (check(9, 10) !== parseInt(digits[9]!, 10)) return 'invalid.cpf';
    if (check(10, 11) !== parseInt(digits[10]!, 10)) return 'invalid.cpf';
    return null;
  }
}
