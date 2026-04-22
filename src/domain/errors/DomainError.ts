/**
 * DomainError — base class for all errors that originate in the domain layer.
 *
 * Throwing a DomainError signals that a business-rule invariant was violated.
 * Infrastructure and interface layers can catch this type to distinguish
 * domain failures from infrastructure failures.
 */
export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainError';
    // Maintains proper prototype chain in transpiled ES5 environments.
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
