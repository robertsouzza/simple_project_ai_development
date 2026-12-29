import { describe, test, expect } from '@jest/globals';
import {
  Entity,
  EntityState,
  Validator,
  ValidationError,
  RequiredRule,
  MinLengthRule,
  EmailRule,
  StrongPasswordRule,
} from '../../src/index';

interface UserState extends EntityState {
  name: string;
  email: string;
  password: string;
}

class User extends Entity<UserState> {
  get name(): string {
    return this.props.name;
  }
  get email(): string {
    return this.props.email;
  }
  get password(): string {
    return this.props.password;
  }

  validate(): ValidationError[] {
    return new Validator().validate([
      {
        fieldCode: 'user.name',
        value: this.props.name,
        rules: [new RequiredRule(), new MinLengthRule(3)],
      },
      {
        fieldCode: 'user.email',
        value: this.props.email,
        rules: [new RequiredRule(), new EmailRule()],
      },
      {
        fieldCode: 'user.password',
        value: this.props.password,
        rules: [new RequiredRule(), new StrongPasswordRule()],
      },
    ]);
  }
}

const UUID_V4 =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const base = {
  name: 'Roberto',
  email: 'roberto@example.com',
  password: 'Aa1@abcd',
};

describe('Entity', () => {
  describe('id', () => {
    test('gera UUID v4 quando id não é fornecido', () => {
      const user = new User(base);
      expect(user.id).toMatch(UUID_V4);
    });

    test('mantém o id fornecido', () => {
      const user = new User({
        id: '00000000-0000-4000-8000-000000000001',
        ...base,
      });
      expect(user.id).toBe('00000000-0000-4000-8000-000000000001');
    });

    test('duas entidades sem id recebem ids distintos', () => {
      const a = new User(base);
      const b = new User(base);
      expect(a.id).not.toBe(b.id);
    });
  });

  describe('equals', () => {
    test('true quando a mesma instância é comparada', () => {
      const user = new User(base);
      expect(user.equals(user)).toBe(true);
    });

    test('true quando os ids coincidem', () => {
      const id = '11111111-1111-4111-8111-111111111111';
      const a = new User({ id, ...base });
      const b = new User({
        id,
        name: 'Outro',
        email: 'outro@example.com',
        password: 'Zz1@zzzz',
      });
      expect(a.equals(b)).toBe(true);
    });

    test('false quando os ids são diferentes', () => {
      const a = new User({ id: '11111111-1111-4111-8111-111111111111', ...base });
      const b = new User({ id: '22222222-2222-4222-8222-222222222222', ...base });
      expect(a.equals(b)).toBe(false);
    });

    test('false quando comparado com null', () => {
      expect(new User(base).equals(null)).toBe(false);
    });

    test('false quando comparado com undefined', () => {
      expect(new User(base).equals(undefined)).toBe(false);
    });
  });

  describe('validate (via subclasse concreta)', () => {
    test('retorna [] quando todos os campos passam', () => {
      expect(new User(base).validate()).toEqual([]);
    });

    test('agrega erros de todos os campos inválidos', () => {
      const errors = new User({
        name: '',
        email: 'nao-eh-email',
        password: '123',
      }).validate();
      expect(errors.map((e) => e.fullCode)).toEqual([
        'user.name.required',
        'user.name.min.length',
        'user.email.invalid.email',
        'user.password.weak.password',
      ]);
    });
  });

  describe('clone', () => {
    test('clone sem argumentos preserva id e estado', () => {
      const user = new User(base);
      const copy = user.clone();
      expect(copy).not.toBe(user);
      expect(copy).toBeInstanceOf(User);
      expect(copy.id).toBe(user.id);
      expect(copy.name).toBe(user.name);
      expect(copy.email).toBe(user.email);
    });

    test('clone com partial mescla sobre o estado atual', () => {
      const user = new User(base);
      const updated = user.clone({ email: 'novo@example.com' });
      expect(updated.id).toBe(user.id);
      expect(updated.name).toBe('Roberto');
      expect(updated.email).toBe('novo@example.com');
      expect(updated.password).toBe('Aa1@abcd');
    });

    test('partial pode sobrescrever o id', () => {
      const user = new User(base);
      const newId = '33333333-3333-4333-8333-333333333333';
      const copy = user.clone({ id: newId });
      expect(copy.id).toBe(newId);
      expect(user.id).not.toBe(newId);
    });

    test('clone preserva o id auto-gerado quando partial não traz id', () => {
      const user = new User(base);
      const copy = user.clone({ name: 'Outro' });
      expect(copy.id).toMatch(UUID_V4);
      expect(copy.id).toBe(user.id);
    });

    test('original permanece intacto após clone (imutabilidade)', () => {
      const user = new User(base);
      user.clone({ name: 'Mudado' });
      expect(user.name).toBe('Roberto');
    });
  });
});
