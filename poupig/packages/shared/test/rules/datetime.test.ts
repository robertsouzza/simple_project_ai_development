import { describe, test, expect } from '@jest/globals';
import {
  DateStringRule,
  MinDateRule,
  MaxDateRule,
  DateRangeRule,
  FutureDateRule,
  PastDateRule,
  TimeStringRule,
} from '../../src/index';

describe('DateStringRule', () => {
  const rule = new DateStringRule();
  test.each<[unknown, string | null]>([
    ['2026-01-15', null],
    ['2026-01-15T10:30:00Z', null],
    ['2026-01-15T10:30:00.123Z', null],
    ['2026-01-15T10:30:00+03:00', null],
    ['2026-13-01', 'invalid.date.string'],
    ['2026/01/15', 'invalid.date.string'],
    ['abc', 'invalid.date.string'],
    [null, 'invalid.date.string'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('MinDateRule', () => {
  const rule = new MinDateRule(new Date('2026-01-01'));
  test('data posterior → null', () =>
    expect(rule.validate(new Date('2026-06-01'))).toBeNull());
  test('data exata → null', () =>
    expect(rule.validate(new Date('2026-01-01'))).toBeNull());
  test('data anterior → min.date', () =>
    expect(rule.validate(new Date('2025-12-01'))).toBe('min.date'));
  test('string ISO posterior → null', () =>
    expect(rule.validate('2026-06-01')).toBeNull());
  test('number (timestamp) posterior → null', () =>
    expect(rule.validate(new Date('2026-06-01').getTime())).toBeNull());
  test('string inválida → min.date', () =>
    expect(rule.validate('abacaxi')).toBe('min.date'));
  test('Date inválida → min.date', () =>
    expect(rule.validate(new Date('abacaxi'))).toBe('min.date'));
  test('tipo incompatível → min.date', () =>
    expect(rule.validate({})).toBe('min.date'));
});

describe('MaxDateRule', () => {
  const rule = new MaxDateRule(new Date('2026-12-31'));
  test('data anterior → null', () =>
    expect(rule.validate(new Date('2026-06-01'))).toBeNull());
  test('data exata → null', () =>
    expect(rule.validate(new Date('2026-12-31'))).toBeNull());
  test('data posterior → max.date', () =>
    expect(rule.validate(new Date('2027-01-01'))).toBe('max.date'));
  test('string ISO anterior → null', () =>
    expect(rule.validate('2026-06-01')).toBeNull());
  test('number anterior → null', () =>
    expect(rule.validate(new Date('2026-06-01').getTime())).toBeNull());
  test('string inválida → max.date', () =>
    expect(rule.validate('abacaxi')).toBe('max.date'));
  test('Date inválida → max.date', () =>
    expect(rule.validate(new Date('abacaxi'))).toBe('max.date'));
  test('tipo incompatível → max.date', () =>
    expect(rule.validate({})).toBe('max.date'));
});

describe('DateRangeRule', () => {
  const rule = new DateRangeRule(
    new Date('2026-01-01'),
    new Date('2026-12-31')
  );
  test('dentro → null', () =>
    expect(rule.validate(new Date('2026-06-01'))).toBeNull());
  test('antes → date.out.of.range', () =>
    expect(rule.validate(new Date('2025-12-01'))).toBe('date.out.of.range'));
  test('depois → date.out.of.range', () =>
    expect(rule.validate(new Date('2027-01-01'))).toBe('date.out.of.range'));
  test('string dentro → null', () =>
    expect(rule.validate('2026-06-01')).toBeNull());
  test('number dentro → null', () =>
    expect(rule.validate(new Date('2026-06-01').getTime())).toBeNull());
  test('Date inválida → date.out.of.range', () =>
    expect(rule.validate(new Date('abacaxi'))).toBe('date.out.of.range'));
  test('string inválida → date.out.of.range', () =>
    expect(rule.validate('abacaxi')).toBe('date.out.of.range'));
  test('tipo errado → date.out.of.range', () =>
    expect(rule.validate({})).toBe('date.out.of.range'));
});

describe('FutureDateRule', () => {
  const rule = new FutureDateRule();
  test('futuro → null', () => {
    const future = new Date(Date.now() + 1000 * 60 * 60);
    expect(rule.validate(future)).toBeNull();
  });
  test('passado → date.not.future', () => {
    const past = new Date(Date.now() - 1000 * 60 * 60);
    expect(rule.validate(past)).toBe('date.not.future');
  });
  test('string futura → null', () => {
    const future = new Date(Date.now() + 1000 * 60 * 60).toISOString();
    expect(rule.validate(future)).toBeNull();
  });
  test('number futuro → null', () =>
    expect(rule.validate(Date.now() + 1000 * 60 * 60)).toBeNull());
  test('string inválida → date.not.future', () =>
    expect(rule.validate('abacaxi')).toBe('date.not.future'));
  test('Date inválida → date.not.future', () =>
    expect(rule.validate(new Date('abacaxi'))).toBe('date.not.future'));
  test('tipo errado → date.not.future', () =>
    expect(rule.validate({})).toBe('date.not.future'));
});

describe('PastDateRule', () => {
  const rule = new PastDateRule();
  test('passado → null', () => {
    const past = new Date(Date.now() - 1000 * 60 * 60);
    expect(rule.validate(past)).toBeNull();
  });
  test('futuro → date.not.past', () => {
    const future = new Date(Date.now() + 1000 * 60 * 60);
    expect(rule.validate(future)).toBe('date.not.past');
  });
  test('string passada → null', () => {
    const past = new Date(Date.now() - 1000 * 60 * 60).toISOString();
    expect(rule.validate(past)).toBeNull();
  });
  test('number passado → null', () =>
    expect(rule.validate(Date.now() - 1000 * 60 * 60)).toBeNull());
  test('string inválida → date.not.past', () =>
    expect(rule.validate('abacaxi')).toBe('date.not.past'));
  test('Date inválida → date.not.past', () =>
    expect(rule.validate(new Date('abacaxi'))).toBe('date.not.past'));
  test('tipo errado → date.not.past', () =>
    expect(rule.validate({})).toBe('date.not.past'));
});

describe('TimeStringRule', () => {
  const rule = new TimeStringRule();
  test.each<[unknown, string | null]>([
    ['00:00', null],
    ['23:59', null],
    ['12:30:45', null],
    ['24:00', 'invalid.time.string'],
    ['12:60', 'invalid.time.string'],
    ['1:00', 'invalid.time.string'],
    ['abc', 'invalid.time.string'],
    [null, 'invalid.time.string'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});
