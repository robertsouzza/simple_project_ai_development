import { describe, test, expect } from '@jest/globals';
import {
  CpfRule,
  CnpjRule,
  CepRule,
  PhoneBrRule,
  RgRule,
} from '../../src/index';

describe('CpfRule', () => {
  const rule = new CpfRule();
  // 529.982.247-25 é um CPF matematicamente válido conhecido para testes
  test.each<[unknown, string | null]>([
    ['52998224725', null],
    ['529.982.247-25', null],
    ['11111111111', 'invalid.cpf'],
    ['12345678900', 'invalid.cpf'],
    ['123', 'invalid.cpf'],
    ['', 'invalid.cpf'],
    [null, 'invalid.cpf'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
  test('primeiro dígito verificador errado', () => {
    // 529.982.247-X5: troca só o 1º DV
    expect(rule.validate('52998224705')).toBe('invalid.cpf');
  });
});

describe('CnpjRule', () => {
  const rule = new CnpjRule();
  // 04.252.011/0001-10 e 11.222.333/0001-81 são CNPJs matematicamente
  // válidos conhecidos para testes.
  test.each<[unknown, string | null]>([
    ['04252011000110', null],
    ['04.252.011/0001-10', null],
    ['11222333000181', null],
    ['11.222.333/0001-81', null],
    ['00000000000000', 'invalid.cnpj'],
    ['11111111111111', 'invalid.cnpj'],
    ['12345678901234', 'invalid.cnpj'],
    ['abc', 'invalid.cnpj'],
    ['', 'invalid.cnpj'],
    [null, 'invalid.cnpj'],
    [undefined, 'invalid.cnpj'],
    [42, 'invalid.cnpj'],
    [{}, 'invalid.cnpj'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));

  test('primeiro dígito verificador errado', () => {
    // 1º DV correto é 1; troca pra 0 para falhar no primeiro check
    expect(rule.validate('04252011000100')).toBe('invalid.cnpj');
  });

  test('segundo dígito verificador errado (primeiro correto)', () => {
    // 2º DV correto é 0; troca pra 1 para passar no primeiro check e falhar
    // no segundo
    expect(rule.validate('04252011000111')).toBe('invalid.cnpj');
  });

  test('comprimento muito curto após strip', () => {
    expect(rule.validate('123')).toBe('invalid.cnpj');
  });
});

describe('CepRule', () => {
  const rule = new CepRule();
  test.each<[unknown, string | null]>([
    ['01310-100', null],
    ['00000-000', null],
    ['01310100', 'invalid.cep'],
    ['123-45', 'invalid.cep'],
    [null, 'invalid.cep'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('PhoneBrRule', () => {
  const rule = new PhoneBrRule();
  test.each<[unknown, string | null]>([
    ['11987654321', null],
    ['(11) 98765-4321', null],
    ['1123456789', null], // fixo 10 dígitos
    ['+5511987654321', null],
    ['10987654321', 'invalid.phone.br'], // DDD < 11
    ['11887654321', 'invalid.phone.br'], // 11 dígitos sem o 9
    ['123', 'invalid.phone.br'],
    [null, 'invalid.phone.br'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});

describe('RgRule', () => {
  const rule = new RgRule();
  test.each<[unknown, string | null]>([
    ['123456789', null],
    ['12345678', null],
    ['1234567X', null],
    ['12.345.678-9', null],
    ['abc', 'invalid.rg'],
    ['12', 'invalid.rg'],
    [null, 'invalid.rg'],
  ])('%p → %p', (v, e) => expect(rule.validate(v)).toBe(e));
});
