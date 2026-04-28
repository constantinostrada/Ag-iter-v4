import { Email } from '@/domain/value-objects/Email';
import { EmployeeId } from '@/domain/value-objects/EmployeeId';
import { EmployeeName } from '@/domain/value-objects/EmployeeName';
import { JobTitle } from '@/domain/value-objects/JobTitle';

/**
 * Employee — core domain entity.
 *
 * Represents a person employed by the organisation. This entity has NO
 * knowledge of persistence, HTTP, or any framework. All invariants are
 * enforced via its value objects and the constructor.
 */
export class Employee {
  private readonly _id: EmployeeId;
  private _name: EmployeeName;
  private _jobTitle: JobTitle;
  private _email: Email;

  private constructor(id: EmployeeId, name: EmployeeName, jobTitle: JobTitle, email: Email) {
    this._id = id;
    this._name = name;
    this._jobTitle = jobTitle;
    this._email = email;
  }

  // ─── Factory methods ────────────────────────────────────────────────────────

  /**
   * Creates a brand-new Employee from raw user input.
   */
  static create(params: { id: string; name: string; jobTitle: string; email: string }): Employee {
    return new Employee(
      EmployeeId.from(params.id),
      EmployeeName.from(params.name),
      JobTitle.from(params.jobTitle),
      Email.from(params.email),
    );
  }

  /**
   * Reconstitutes an Employee from a persistence record.
   * Skips "creation" semantics — use for hydrating stored data only.
   */
  static reconstitute(params: {
    id: string;
    name: string;
    jobTitle: string;
    email: string;
  }): Employee {
    return new Employee(
      EmployeeId.from(params.id),
      EmployeeName.from(params.name),
      JobTitle.from(params.jobTitle),
      Email.from(params.email),
    );
  }

  // ─── Getters ─────────────────────────────────────────────────────────────────

  get id(): EmployeeId {
    return this._id;
  }

  get name(): EmployeeName {
    return this._name;
  }

  get jobTitle(): JobTitle {
    return this._jobTitle;
  }

  get email(): Email {
    return this._email;
  }

  // ─── Mutating behaviour ─────────────────────────────────────────────────────

  rename(newName: string): void {
    this._name = EmployeeName.from(newName);
  }

  changeJobTitle(newTitle: string): void {
    this._jobTitle = JobTitle.from(newTitle);
  }

  changeEmail(newEmail: string): void {
    this._email = Email.from(newEmail);
  }
}
