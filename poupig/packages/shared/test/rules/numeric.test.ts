import { describe, test, expect } from '@jest/globals';
import {
  MaxValueRule,
  RangeValueRule,
  IntegerRule,
  PositiveRule,
  NegativeRule,
  PrecisionRule,
} from '../../src/index';

describe('MaxValueRule', () => {
  const rule = new MaxValueRule(10);
  test.each<[unknown, string | null]>([
    [10, null],
    [5, null],
    [11, 'max.value'],
    ['5', 'max.value'],
    [NaN, 'max.value'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('RangeValueRule', () => {
  const rule = new RangeValueRule(0, 100);
  test.each<[unknown, string | null]>([
    [0, null],
    [50, null],
    [100, null],
    [-1, 'range.value'],
    [101, 'range.value'],
    ['50', 'range.value'],
    [NaN, 'range.value'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('IntegerRule', () => {
  const rule = new IntegerRule();
  test.each<[unknown, string | null]>([
    [42, null],
    [0, null],
    [-3, null],
    [3.14, 'not.integer'],
    ['3', 'not.integer'],
    [NaN, 'not.integer'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('PositiveRule', () => {
  const rule = new PositiveRule();
  test.each<[unknown, string | null]>([
    [1, null],
    [0.5, null],
    [0, 'not.positive'],
    [-1, 'not.positive'],
    ['1', 'not.positive'],
    [NaN, 'not.positive'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('NegativeRule', () => {
  const rule = new NegativeRule();
  test.each<[unknown, string | null]>([
    [-1, null],
    [-0.5, null],
    [0, 'not.negative'],
    [1, 'not.negative'],
    ['-1', 'not.negative'],
    [NaN, 'not.negative'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('PrecisionRule', () => {
  const rule = new PrecisionRule(2);
  test.each<[unknown, string | null]>([
    [1.23, null],
    [1.2, null],
    [1, null],
    [0, null],
    [-1.23, null],
    [-5, null],
    [1.234, 'max.precision'],
    [-1.234, 'max.precision'],
    ['1.23', 'max.precision'],
    [null, 'max.precision'],
    [undefined, 'max.precision'],
    [NaN, 'max.precision'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));

  test('precisão 0 aceita só inteiros', () => {
    const r = new PrecisionRule(0);
    expect(r.validate(5)).toBeNull();
    expect(r.validate(5.1)).toBe('max.precision');
  });
});
