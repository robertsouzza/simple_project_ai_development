import { ValidationRule } from '../validation-rule.interface';

export class NoRepeatCharsRule implements ValidationRule {
  constructor(private readonly maxConsecutive: number = 2) {}

  validate(value: unknown): string | null {
    if (typeof value !== 'string') return 'repeat.chars';
    let streak = 1;
    for (let i = 1; i < value.length; i++) {
      if (value[i] === value[i - 1]) {
        streak++;
        if (streak > this.maxConsecutive) return 'repeat.chars';
      } else {
        streak = 1;
      }
    }
    return null;
  }
}
