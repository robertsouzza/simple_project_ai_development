import { describe, test, expect } from '@jest/globals';
import {
  StrongPasswordRule,
  NoCommonPasswordRule,
  NoRepeatCharsRule,
  HasUpperCaseRule,
  HasLowerCaseRule,
  HasNumberRule,
  HasSpecialCharRule,
} from '../../src/index';

describe('HasUpperCaseRule', () => {
  const rule = new HasUpperCaseRule();
  test.each<[unknown, string | null]>([
    ['abC', null],
    ['abc', 'missing.uppercase'],
    ['', 'missing.uppercase'],
    [null, 'missing.uppercase'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('HasLowerCaseRule', () => {
  const rule = new HasLowerCaseRule();
  test.each<[unknown, string | null]>([
    ['ABc', null],
    ['ABC', 'missing.lowercase'],
    [null, 'missing.lowercase'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('HasNumberRule', () => {
  const rule = new HasNumberRule();
  test.each<[unknown, string | null]>([
    ['ab1', null],
    ['abc', 'missing.number'],
    [null, 'missing.number'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('HasSpecialCharRule', () => {
  const rule = new HasSpecialCharRule();
  test.each<[unknown, string | null]>([
    ['abc!', null],
    ['abc@', null],
    ['abc', 'missing.special'],
    [null, 'missing.special'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('StrongPasswordRule', () => {
  test('todos os requisitos default atendidos → null', () => {
    const rule = new StrongPasswordRule();
    expect(rule.validate('Aa1@abcd')).toBeNull();
  });
  test('curto demais → weak.password', () => {
    const rule = new StrongPasswordRule();
    expect(rule.validate('Aa1@')).toBe('weak.password');
  });
  test('sem upper → weak.password', () => {
    const rule = new StrongPasswordRule();
    expect(rule.validate('aa1@abcd')).toBe('weak.password');
  });
  test('sem lower → weak.password', () => {
    const rule = new StrongPasswordRule();
    expect(rule.validate('AA1@ABCD')).toBe('weak.password');
  });
  test('sem number → weak.password', () => {
    const rule = new StrongPasswordRule();
    expect(rule.validate('Aa!@abcd')).toBe('weak.password');
  });
  test('sem special → weak.password', () => {
    const rule = new StrongPasswordRule();
    expect(rule.validate('Aa1abcd1')).toBe('weak.password');
  });
  test('tipo errado → weak.password', () => {
    const rule = new StrongPasswordRule();
    expect(rule.validate(null)).toBe('weak.password');
  });
  test('customizado: tudo opcional exceto comprimento', () => {
    const rule = new StrongPasswordRule({
      minLength: 4,
      requireUpper: false,
      requireLower: false,
      requireNumber: false,
      requireSpecial: false,
    });
    expect(rule.validate('abcd')).toBeNull();
  });
});

describe('NoCommonPasswordRule', () => {
  test('senha comum → common.password', () => {
    const rule = new NoCommonPasswordRule();
    expect(rule.validate('123456')).toBe('common.password');
  });
  test('senha comum em caixa alta → common.password', () => {
    const rule = new NoCommonPasswordRule();
    expect(rule.validate('PASSWORD')).toBe('common.password');
  });
  test('senha não listada → null', () => {
    const rule = new NoCommonPasswordRule();
    expect(rule.validate('MyStrongP@ss!')).toBeNull();
  });
  test('tipo errado → common.password', () => {
    const rule = new NoCommonPasswordRule();
    expect(rule.validate(null)).toBe('common.password');
  });
  test('blacklist customizada', () => {
    const rule = new NoCommonPasswordRule(['poupig']);
    expect(rule.validate('poupig')).toBe('common.password');
    expect(rule.validate('outra')).toBeNull();
  });
});

describe('NoRepeatCharsRule', () => {
  test('sem repetições longas → null', () => {
    const rule = new NoRepeatCharsRule();
    expect(rule.validate('abcabc')).toBeNull();
  });
  test('2 iguais ok no default', () => {
    const rule = new NoRepeatCharsRule();
    expect(rule.validate('aabb')).toBeNull();
  });
  test('3 iguais seguidos → repeat.chars', () => {
    const rule = new NoRepeatCharsRule();
    expect(rule.validate('aaab')).toBe('repeat.chars');
  });
  test('max customizado = 1', () => {
    const rule = new NoRepeatCharsRule(1);
    expect(rule.validate('aa')).toBe('repeat.chars');
    expect(rule.validate('ab')).toBeNull();
  });
  test('tipo errado → repeat.chars', () => {
    const rule = new NoRepeatCharsRule();
    expect(rule.validate(null)).toBe('repeat.chars');
  });
  test('string vazia → null', () => {
    const rule = new NoRepeatCharsRule();
    expect(rule.validate('')).toBeNull();
  });
});
