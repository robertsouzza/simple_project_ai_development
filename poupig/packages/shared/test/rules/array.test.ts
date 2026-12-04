import { describe, test, expect } from '@jest/globals';
import {
  MinItemsRule,
  MaxItemsRule,
  UniqueItemsRule,
  InRule,
  NotInRule,
} from '../../src/index';

describe('MinItemsRule', () => {
  const rule = new MinItemsRule(2);
  test.each<[unknown, string | null]>([
    [[1, 2], null],
    [[1, 2, 3], null],
    [[1], 'min.items'],
    [[], 'min.items'],
    ['abc', 'min.items'],
    [null, 'min.items'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('MaxItemsRule', () => {
  const rule = new MaxItemsRule(2);
  test.each<[unknown, string | null]>([
    [[1, 2], null],
    [[1], null],
    [[], null],
    [[1, 2, 3], 'max.items'],
    ['abc', 'max.items'],
    [null, 'max.items'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('UniqueItemsRule', () => {
  const rule = new UniqueItemsRule();
  test.each<[unknown, string | null]>([
    [[1, 2, 3], null],
    [['a', 'b', 'c'], null],
    [[], null],
    [[1, 1], 'duplicate.items'],
    ['abc', 'duplicate.items'],
    [null, 'duplicate.items'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('InRule', () => {
  const rule = new InRule(['red', 'green', 'blue']);
  test.each<[unknown, string | null]>([
    ['red', null],
    ['blue', null],
    ['purple', 'not.in.list'],
    [null, 'not.in.list'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('NotInRule', () => {
  const rule = new NotInRule(['admin', 'root']);
  test.each<[unknown, string | null]>([
    ['user', null],
    ['guest', null],
    ['admin', 'in.blacklist'],
    ['root', 'in.blacklist'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});
