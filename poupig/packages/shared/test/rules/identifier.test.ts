import { describe, test, expect } from '@jest/globals';
import {
  UuidRule,
  SlugRule,
  HexColorRule,
  JsonStringRule,
} from '../../src/index';

describe('UuidRule', () => {
  const rule = new UuidRule();
  test.each<[unknown, string | null]>([
    ['3b241101-e2bb-4255-8caf-4136c566a962', null],
    ['3B241101-E2BB-4255-8CAF-4136C566A962', null],
    ['3b241101-e2bb-3255-8caf-4136c566a962', 'invalid.uuid'], // v3
    ['abc', 'invalid.uuid'],
    [null, 'invalid.uuid'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('SlugRule', () => {
  const rule = new SlugRule();
  test.each<[unknown, string | null]>([
    ['meu-slug', null],
    ['abc', null],
    ['abc-123', null],
    ['MEU-SLUG', 'invalid.slug'],
    ['meu slug', 'invalid.slug'],
    ['-meu-slug', 'invalid.slug'],
    ['meu-slug-', 'invalid.slug'],
    [null, 'invalid.slug'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('HexColorRule', () => {
  const rule = new HexColorRule();
  test.each<[unknown, string | null]>([
    ['#FFF', null],
    ['#000', null],
    ['#FFFFFF', null],
    ['#aabbcc', null],
    ['FFFFFF', 'invalid.hex.color'],
    ['#FFFF', 'invalid.hex.color'],
    ['#GGG', 'invalid.hex.color'],
    [null, 'invalid.hex.color'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('JsonStringRule', () => {
  const rule = new JsonStringRule();
  test.each<[unknown, string | null]>([
    ['{"a":1}', null],
    ['[]', null],
    ['42', null],
    ['null', null],
    ['{a:1}', 'invalid.json'],
    ['', 'invalid.json'],
    [{ a: 1 }, 'invalid.json'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});
