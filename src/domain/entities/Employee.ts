import { Email } from '@/domain/value-objects/Email';
import { EmployeeId } from '@/domain/value-objects/EmployeeId';
import { HireDate } from '@/domain/value-objects/HireDate';
import { JobTitle } from '@/domain/value-objects/JobTitle';
import { PersonName } from '@/domain/value-objects/PersonName';

/**
 * Employee — core domain entity representing a person hired by the company.
 *
 * All invariants are enforced through Value Objects, so the entity itself
 * cannot be constructed in an invalid state. This entity has NO knowledge
 * of persistence, HTTP, or any framework.
 */
export class Employee {
  private readonly _id: EmployeeId;
  private _firstName: PersonName;
  private _lastName: PersonName;
  private _email: Email;
  private _jobTitle: JobTitle;
  private _hireDate: HireDate;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  private constructor(
    id: EmployeeId,
    firstName: PersonName,
    lastName: PersonName,
    email: Email,
    jobTitle: JobTitle,
    hireDate: HireDate,
    createdAt: Date,
    updatedAt: Date,
  ) {
    this._id = id;
    this._firstName = firstName;
    this._lastName = lastName;
    this._email = email;
    this._jobTitle = jobTitle;
    this._hireDate = hireDate;
    this._createdAt = createdAt;
    this._updatedAt = updatedAt;
  }

  // ─── Factory methods ────────────────────────────────────────────────────────

  /**
   * Creates a brand-new Employee. Use this when creating from user input.
   */
  static create(params: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    jobTitle: string;
    hireDate: string | Date;
  }): Employee {
    const now = new Date();
    return new Employee(
      EmployeeId.from(params.id),
      PersonName.from(params.firstName),
      PersonName.from(params.lastName),
      Email.from(params.email),
      JobTitle.from(params.jobTitle),
      HireDate.from(params.hireDate),
      now,
      now,
    );
  }

  /**
   * Reconstitutes an Employee from a persistence record.
   */
  static reconstitute(params: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    jobTitle: string;
    hireDate: string | Date;
    createdAt: Date;
    updatedAt: Date;
  }): Employee {
    return new Employee(
      EmployeeId.from(params.id),
      PersonName.from(params.firstName),
      PersonName.from(params.lastName),
      Email.from(params.email),
      JobTitle.from(params.jobTitle),
      HireDate.from(params.hireDate),
      params.createdAt,
      params.updatedAt,
    );
  }

  // ─── Getters ─────────────────────────────────────────────────────────────────

  get id(): EmployeeId {
    return this._id;
  }

  get firstName(): PersonName {
    return this._firstName;
  }

  get lastName(): PersonName {
    return this._lastName;
  }

  get email(): Email {
    return this._email;
  }

  get jobTitle(): JobTitle {
    return this._jobTitle;
  }

  get hireDate(): HireDate {
    return this._hireDate;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // ─── Mutating behaviour ───────────────────────────────────────────────────

  updateProfile(params: {
    firstName?: string;
    lastName?: string;
    email?: string;
    jobTitle?: string;
  }): void {
    if (params.firstName !== undefined) {
      this._firstName = PersonName.from(params.firstName);
    }
    if (params.lastName !== undefined) {
      this._lastName = PersonName.from(params.lastName);
    }
    if (params.email !== undefined) {
      this._email = Email.from(params.email);
    }
    if (params.jobTitle !== undefined) {
      this._jobTitle = JobTitle.from(params.jobTitle);
    }
    this._touch();
  }

  private _touch(): void {
    this._updatedAt = new Date();
  }
}
