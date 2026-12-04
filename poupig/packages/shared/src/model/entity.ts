import { v4 as uuidv4 } from 'uuid';
import { ValidationError } from '../error/validation.error';

export interface EntityProps {
  id?: string;
}

export abstract class Entity<P extends EntityProps> {
  public readonly id: string;
  protected readonly props: P;

  constructor(props: P) {
    this.id = props.id ?? uuidv4();
    this.props = props;
  }

  abstract validate(): ValidationError[];

  equals(other: Entity<EntityProps> | null | undefined): boolean {
    if (other === null || other === undefined) return false;
    if (this === other) return true;
    return this.id === other.id;
  }
}
