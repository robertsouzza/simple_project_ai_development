import { describe, test, expect } from '@jest/globals';
import {
  TrimRule,
  NoWhitespaceRule,
  AlphaRule,
  AlphaNumericRule,
  StartsWithRule,
  EndsWithRule,
  ContainsRule,
  RegexRule,
  UpperCaseRule,
  LowerCaseRule,
} from '../../src/index';

describe('TrimRule', () => {
  const rule = new TrimRule();
  test.each<[unknown, string | null]>([
    ['abc', null],
    ['  abc', 'untrimmed'],
    ['abc  ', 'untrimmed'],
    ['', null],
    [42, 'untrimmed'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('NoWhitespaceRule', () => {
  const rule = new NoWhitespaceRule();
  test.each<[unknown, string | null]>([
    ['abc', null],
    ['a b', 'has.whitespace'],
    ['a\tb', 'has.whitespace'],
    ['a\nb', 'has.whitespace'],
    [null, 'has.whitespace'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('AlphaRule', () => {
  const rule = new AlphaRule();
  test.each<[unknown, string | null]>([
    ['abc', null],
    ['AbC', null],
    ['ab1', 'invalid.alpha'],
    ['', 'invalid.alpha'],
    [null, 'invalid.alpha'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('AlphaNumericRule', () => {
  const rule = new AlphaNumericRule();
  test.each<[unknown, string | null]>([
    ['abc123', null],
    ['abc', null],
    ['123', null],
    ['abc-123', 'invalid.alphanumeric'],
    [42, 'invalid.alphanumeric'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('StartsWithRule', () => {
  const rule = new StartsWithRule('pre_');
  test('prefixo correto → null', () =>
    expect(rule.validate('pre_abc')).toBeNull());
  test('prefixo errado → invalid.prefix', () =>
    expect(rule.validate('abc')).toBe('invalid.prefix'));
  test('tipo errado → invalid.prefix', () =>
    expect(rule.validate(null)).toBe('invalid.prefix'));
});

describe('EndsWithRule', () => {
  const rule = new EndsWithRule('_end');
  test('sufixo correto → null', () =>
    expect(rule.validate('abc_end')).toBeNull());
  test('sufixo errado → invalid.suffix', () =>
    expect(rule.validate('abc')).toBe('invalid.suffix'));
  test('tipo errado → invalid.suffix', () =>
    expect(rule.validate(123)).toBe('invalid.suffix'));
});

describe('ContainsRule', () => {
  const rule = new ContainsRule('@');
  test('contém → null', () =>
    expect(rule.validate('a@b')).toBeNull());
  test('não contém → missing.substring', () =>
    expect(rule.validate('ab')).toBe('missing.substring'));
  test('tipo errado → missing.substring', () =>
    expect(rule.validate(null)).toBe('missing.substring'));
});

describe('RegexRule', () => {
  test('match → null', () => {
    const rule = new RegexRule(/^\d+$/);
    expect(rule.validate('123')).toBeNull();
  });
  test('no match → code padrão', () => {
    const rule = new RegexRule(/^\d+$/);
    expect(rule.validate('abc')).toBe('invalid.pattern');
  });
  test('code customizado', () => {
    const rule = new RegexRule(/^\d+$/, 'only.digits');
    expect(rule.validate('abc')).toBe('only.digits');
  });
  test('tipo errado', () => {
    const rule = new RegexRule(/^\d+$/);
    expect(rule.validate(null)).toBe('invalid.pattern');
  });
});

describe('UpperCaseRule', () => {
  const rule = new UpperCaseRule();
  test.each<[unknown, string | null]>([
    ['ABC', null],
    ['Abc', 'not.uppercase'],
    ['', 'not.uppercase'],
    [null, 'not.uppercase'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('LowerCaseRule', () => {
  const rule = new LowerCaseRule();
  test.each<[unknown, string | null]>([
    ['abc', null],
    ['aBc', 'not.lowercase'],
    ['', 'not.lowercase'],
    [null, 'not.lowercase'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});
