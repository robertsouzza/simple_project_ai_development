import { describe, test, expect } from '@jest/globals';
import {
  NotNullRule,
  NotUndefinedRule,
  EqualsRule,
  NotEqualsRule,
} from '../../src/index';

describe('NotNullRule', () => {
  const rule = new NotNullRule();
  test('valor → null', () => expect(rule.validate('x')).toBeNull());
  test('undefined → null', () => expect(rule.validate(undefined)).toBeNull());
  test('null → null.not.allowed', () =>
    expect(rule.validate(null)).toBe('null.not.allowed'));
});

describe('NotUndefinedRule', () => {
  const rule = new NotUndefinedRule();
  test('valor → null', () => expect(rule.validate('x')).toBeNull());
  test('null → null', () => expect(rule.validate(null)).toBeNull());
  test('undefined → undefined.not.allowed', () =>
    expect(rule.validate(undefined)).toBe('undefined.not.allowed'));
});

describe('EqualsRule', () => {
  test('igual → null', () =>
    expect(new EqualsRule('abc').validate('abc')).toBeNull());
  test('diferente → not.equal', () =>
    expect(new EqualsRule('abc').validate('xyz')).toBe('not.equal'));
  test('comparação exata (===)', () =>
    expect(new EqualsRule(1).validate('1' as unknown)).toBe('not.equal'));
});

describe('NotEqualsRule', () => {
  test('diferente → null', () =>
    expect(new NotEqualsRule('abc').validate('xyz')).toBeNull());
  test('igual → forbidden.value', () =>
    expect(new NotEqualsRule('abc').validate('abc')).toBe('forbidden.value'));
});
