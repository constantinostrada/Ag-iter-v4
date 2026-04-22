import { DomainError } from '@/domain/errors/DomainError';
import { ItemName } from '@/domain/value-objects/ItemName';

describe('ItemName', () => {
  it('creates a valid name from a well-formed string', () => {
    const name = ItemName.from('My first item');
    expect(name.value).toBe('My first item');
  });

  it('trims surrounding whitespace', () => {
    const name = ItemName.from('  trimmed  ');
    expect(name.value).toBe('trimmed');
  });

  it('throws DomainError when the string is empty', () => {
    expect(() => ItemName.from('')).toThrow(DomainError);
    expect(() => ItemName.from('   ')).toThrow(DomainError);
  });

  it('throws DomainError when the string exceeds 120 characters', () => {
    const tooLong = 'a'.repeat(121);
    expect(() => ItemName.from(tooLong)).toThrow(DomainError);
  });

  it('accepts exactly 120 characters', () => {
    const exactly = 'a'.repeat(120);
    expect(() => ItemName.from(exactly)).not.toThrow();
  });

  it('implements value equality', () => {
    const a = ItemName.from('Hello');
    const b = ItemName.from('Hello');
    const c = ItemName.from('World');
    expect(a.equals(b)).toBe(true);
    expect(a.equals(c)).toBe(false);
  });
});
