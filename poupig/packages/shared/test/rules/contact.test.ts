import { describe, test, expect } from '@jest/globals';
import { UrlRule, PhoneRule, DomainRule } from '../../src/index';

describe('UrlRule', () => {
  const rule = new UrlRule();
  test.each<[unknown, string | null]>([
    ['https://example.com', null],
    ['http://example.com/path?x=1', null],
    ['ftp://example.com', 'invalid.url'],
    ['not a url', 'invalid.url'],
    ['', 'invalid.url'],
    [null, 'invalid.url'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('PhoneRule', () => {
  test('E.164 válido → null', () => {
    const rule = new PhoneRule();
    expect(rule.validate('+5511987654321')).toBeNull();
  });
  test('E.164 inválido (sem +) → invalid.phone', () => {
    const rule = new PhoneRule();
    expect(rule.validate('5511987654321')).toBe('invalid.phone');
  });
  test('tipo errado', () => {
    const rule = new PhoneRule();
    expect(rule.validate(null)).toBe('invalid.phone');
  });
  test('regex customizada aceita', () => {
    const rule = new PhoneRule(/^\d{10}$/);
    expect(rule.validate('1198765432')).toBeNull();
  });
  test('regex customizada rejeita', () => {
    const rule = new PhoneRule(/^\d{10}$/);
    expect(rule.validate('+5511987654321')).toBe('invalid.phone');
  });
});

describe('DomainRule', () => {
  const rule = new DomainRule();
  test.each<[unknown, string | null]>([
    ['example.com', null],
    ['sub.example.co.uk', null],
    ['https://example.com', 'invalid.domain'],
    ['not a domain', 'invalid.domain'],
    ['.com', 'invalid.domain'],
    [null, 'invalid.domain'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});
