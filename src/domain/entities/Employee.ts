import { EmployeeEmail } from '@/domain/value-objects/EmployeeEmail';
import { EmployeeId } from '@/domain/value-objects/EmployeeId';
import { EmployeeName } from '@/domain/value-objects/EmployeeName';

/**
 * Employee — core domain entity representing a person working at the company.
 *
 * Carries only the basic identity/contact fields required by the
 * employee directory use cases (list + search). Extend with more
 * attributes (department, role, manager, etc.) as new requirements land.
 *
 * The entity is framework-agnostic: no knowledge of HTTP, persistence,
 * or serialization. Invariants are enforced via value objects.
 */
export class Employee {
  private readonly _id: EmployeeId;
  private _name: EmployeeName;
  private _email: EmployeeEmail;
  private _position: string;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  private constructor(
    id: EmployeeId,
    name: EmployeeName,
    email: EmployeeEmail,
    position: string,
    createdAt: Date,
    updatedAt: Date,
  ) {
    this._id = id;
    this._name = name;
    this._email = email;
    this._position = position;
    this._createdAt = createdAt;
    this._updatedAt = updatedAt;
  }

  // ─── Factory methods ────────────────────────────────────────────────────────

  /**
   * Creates a brand-new Employee. Use this when creating from user input.
   */
  static create(params: {
    id: string;
    name: string;
    email: string;
    position?: string;
  }): Employee {
    const now = new Date();
    return new Employee(
      EmployeeId.from(params.id),
      EmployeeName.from(params.name),
      EmployeeEmail.from(params.email),
      params.position?.trim() ?? '',
      now,
      now,
    );
  }

  /**
   * Reconstitutes an Employee from a persistence record.
   */
  static reconstitute(params: {
    id: string;
    name: string;
    email: string;
    position: string;
    createdAt: Date;
    updatedAt: Date;
  }): Employee {
    return new Employee(
      EmployeeId.from(params.id),
      EmployeeName.from(params.name),
      EmployeeEmail.from(params.email),
      params.position,
      params.createdAt,
      params.updatedAt,
    );
  }

  // ─── Getters ─────────────────────────────────────────────────────────────────

  get id(): EmployeeId {
    return this._id;
  }

  get name(): EmployeeName {
    return this._name;
  }

  get email(): EmployeeEmail {
    return this._email;
  }

  get position(): string {
    return this._position;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // ─── Mutating behaviour ───────────────────────────────────────────────────

  rename(newName: string): void {
    this._name = EmployeeName.from(newName);
    this._touch();
  }

  changeEmail(newEmail: string): void {
    this._email = EmployeeEmail.from(newEmail);
    this._touch();
  }

  updatePosition(position: string): void {
    this._position = position.trim();
    this._touch();
  }

  // ─── Private helpers ─────────────────────────────────────────────────────

  private _touch(): void {
    this._updatedAt = new Date();
  }
}
