import { ValidationRule } from '../validation-rule.interface';

const DOMAIN =
  /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i;

export class DomainRule implements ValidationRule {
  validate(value: unknown): string | null {
    if (typeof value !== 'string' || !DOMAIN.test(value)) {
      return 'invalid.domain';
    }
    return null;
  }
}
