/**
 * ValidationError — domain-level error for input validation failures.
 *
 * Carries an optional `field` name to pinpoint which property failed,
 * allowing the HTTP layer to surface field-specific error messages.
 */
export class ValidationError extends Error {
  readonly field?: string;

  constructor(message: string, field?: string) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
