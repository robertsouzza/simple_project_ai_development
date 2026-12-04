import { describe, test, expect } from '@jest/globals';
import {
  Entity,
  EntityProps,
  Validator,
  ValidationError,
  RequiredRule,
  MinLengthRule,
  EmailRule,
  StrongPasswordRule,
} from '../../src/index';

interface UserProps extends EntityProps {
  name: string;
  email: string;
  password: string;
}

class User extends Entity<UserProps> {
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

describe('Entity', () => {
  describe('id', () => {
    test('gera UUID v4 quando id não é fornecido', () => {
      const user = new User({
        name: 'Roberto',
        email: 'roberto@example.com',
        password: 'Aa1@abcd',
      });
      expect(user.id).toMatch(UUID_V4);
    });

    test('mantém o id fornecido', () => {
      const user = new User({
        id: '00000000-0000-4000-8000-000000000001',
        name: 'Roberto',
        email: 'roberto@example.com',
        password: 'Aa1@abcd',
      });
      expect(user.id).toBe('00000000-0000-4000-8000-000000000001');
    });

    test('duas entidades sem id recebem ids distintos', () => {
      const a = new User({
        name: 'A',
        email: 'a@example.com',
        password: 'Aa1@abcd',
      });
      const b = new User({
        name: 'B',
        email: 'b@example.com',
        password: 'Aa1@abcd',
      });
      expect(a.id).not.toBe(b.id);
    });
  });

  describe('equals', () => {
    const base = {
      name: 'Roberto',
      email: 'roberto@example.com',
      password: 'Aa1@abcd',
    };

    test('true quando a mesma instância é comparada', () => {
      const user = new User(base);
      expect(user.equals(user)).toBe(true);
    });

    test('true quando os ids coincidem', () => {
      const id = '11111111-1111-4111-8111-111111111111';
      const a = new User({ id, ...base });
      const b = new User({ id, name: 'Outro', email: 'outro@example.com', password: 'Zz1@zzzz' });
      expect(a.equals(b)).toBe(true);
    });

    test('false quando os ids são diferentes', () => {
      const a = new User({ id: '11111111-1111-4111-8111-111111111111', ...base });
      const b = new User({ id: '22222222-2222-4222-8222-222222222222', ...base });
      expect(a.equals(b)).toBe(false);
    });

    test('false quando comparado com null', () => {
      const user = new User(base);
      expect(user.equals(null)).toBe(false);
    });

    test('false quando comparado com undefined', () => {
      const user = new User(base);
      expect(user.equals(undefined)).toBe(false);
    });
  });

  describe('validate (via subclasse concreta)', () => {
    test('retorna [] quando todos os campos passam', () => {
      const user = new User({
        name: 'Roberto',
        email: 'roberto@example.com',
        password: 'Aa1@abcd',
      });
      expect(user.validate()).toEqual([]);
    });

    test('agrega erros de todos os campos inválidos', () => {
      const user = new User({
        name: '',
        email: 'nao-eh-email',
        password: '123',
      });
      const errors = user.validate();
      expect(errors.map((e) => e.fullCode)).toEqual([
        'user.name.required',
        'user.name.min.length',
        'user.email.invalid.email',
        'user.password.weak.password',
      ]);
    });
  });
});
