import { ValidationRule } from '../validation-rule.interface';

const DEFAULT_BLACKLIST: readonly string[] = [
  '123456',
  '123456789',
  'password',
  'qwerty',
  'abc123',
  '111111',
  '12345678',
  'admin',
  'letmein',
  'welcome',
];

export class NoCommonPasswordRule implements ValidationRule {
  private readonly blacklist: Set<string>;

  constructor(blacklist: readonly string[] = DEFAULT_BLACKLIST) {
    this.blacklist = new Set(blacklist.map((s) => s.toLowerCase()));
  }

  validate(value: unknown): string | null {
    if (typeof value !== 'string' || this.blacklist.has(value.toLowerCase())) {
      return 'common.password';
    }
    return null;
  }
}
