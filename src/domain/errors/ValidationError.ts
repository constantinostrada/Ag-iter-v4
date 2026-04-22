/**
 * ValidationError — thrown when user-supplied data violates a domain
 * validation rule (missing field, wrong type, out-of-range value, etc.).
 *
 * Extends Error directly so that both the domain layer and any outer layer
 * can catch it without taking a dependency on DomainError or ApplicationError.
 */
export class ValidationError extends Error {
  /** The name of the field that failed validation, if applicable. */
  readonly field: string;

  constructor(field: string, message: string) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
    // Maintains correct instanceof checks when transpiled to ES5.
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
