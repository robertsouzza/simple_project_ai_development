import { ValidationRule } from '../validation-rule.interface';

const CEP = /^\d{5}-\d{3}$/;

export class CepRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !CEP.test(value)) {
      return 'invalid.cep';
    }
    return null;
  }
}
