import { v4 as uuidv4 } from 'uuid';
import { ValidationError } from '../error/validation.error';

export interface EntityState {
  id?: string;
}

export type EntityProps = EntityState;

export abstract class Entity<P extends EntityState> {
  public readonly id: string;
  protected readonly props: P;

  constructor(props: P) {
    this.id = props.id ?? uuidv4();
    this.props = props;
  }

  abstract validate(): ValidationError[];

  equals(other: Entity<EntityState> | null | undefined): boolean {
    if (other === null || other === undefined) return false;
    if (this === other) return true;
    return this.id === other.id;
  }

  clone(partial: Partial<P> = {}): this {
    const merged = { ...this.props, id: this.id, ...partial } as P;
    const Ctor = this.constructor as new (props: P) => this;
    return new Ctor(merged);
  }
}
