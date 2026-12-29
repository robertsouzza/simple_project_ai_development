import { describe, test, expect } from '@jest/globals';
import {
  UseCase,
  Entity,
  EntityState,
  Validator,
  ValidationError,
  ValidationException,
  RequiredRule,
  MinLengthRule,
  EmailRule,
  StrongPasswordRule,
} from '../../src/index';

// --- Entidade de domínio usada pelo caso de uso -----------------------------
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

// --- Caso de uso concreto implementando UseCase<I, O> -----------------------
interface CreateUserInput {
  name: string;
  email: string;
  password: string;
}

interface CreateUserOutput {
  id: string;
  name: string;
  email: string;
}

class CreateUserUseCase implements UseCase<CreateUserInput, CreateUserOutput> {
  async execute(input: CreateUserInput): Promise<CreateUserOutput> {
    const user = new User(input);
    const errors = user.validate();
    if (errors.length > 0) throw new ValidationException(errors);
    return { id: user.id, name: user.name, email: user.email };
  }
}

const UUID_V4 =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

describe('UseCase (via CreateUserUseCase)', () => {
  test('execute retorna a saída quando a entrada é válida', async () => {
    const useCase = new CreateUserUseCase();
    const output = await useCase.execute({
      name: 'Roberto',
      email: 'roberto@example.com',
      password: 'Aa1@abcd',
    });
    expect(output.id).toMatch(UUID_V4);
    expect(output.name).toBe('Roberto');
    expect(output.email).toBe('roberto@example.com');
  });

  test('execute devolve uma Promise', () => {
    const useCase = new CreateUserUseCase();
    const result = useCase.execute({
      name: 'Roberto',
      email: 'roberto@example.com',
      password: 'Aa1@abcd',
    });
    expect(result).toBeInstanceOf(Promise);
  });

  test('execute lança ValidationException quando a entrada é inválida', async () => {
    const useCase = new CreateUserUseCase();
    await expect(
      useCase.execute({ name: '', email: 'nao-eh-email', password: '123' })
    ).rejects.toBeInstanceOf(ValidationException);
  });

  test('a ValidationException lançada carrega todos os erros agregados', async () => {
    const useCase = new CreateUserUseCase();
    try {
      await useCase.execute({
        name: '',
        email: 'nao-eh-email',
        password: '123',
      });
      throw new Error('deveria ter lançado');
    } catch (err) {
      expect(err).toBeInstanceOf(ValidationException);
      const exc = err as ValidationException;
      expect(exc.errors.map((e) => e.fullCode)).toEqual([
        'user.name.required',
        'user.name.min.length',
        'user.email.invalid.email',
        'user.password.weak.password',
      ]);
    }
  });
});
