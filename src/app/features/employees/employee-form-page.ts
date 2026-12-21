import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Button } from '../../shared/components/button/button';
import { FormField } from '../../shared/components/form-field/form-field';
import { TextInput } from '../../shared/components/text-input/text-input';
import { employeeGroups, employees, employeeStatuses } from './employee-data';

type EmployeeFormField =
  | 'username'
  | 'firstName'
  | 'lastName'
  | 'email'
  | 'birthDate'
  | 'basicSalary'
  | 'status'
  | 'group'
  | 'description';

@Component({
  selector: 'app-employee-form-page',
  imports: [Button, FormField, ReactiveFormsModule, RouterLink, TextInput],
  templateUrl: './employee-form-page.html',
})
export class EmployeeFormPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly employeeId = Number(this.route.snapshot.paramMap.get('id'));

  protected readonly isEdit = this.route.snapshot.url.at(-1)?.path === 'edit';
  protected readonly employee = this.isEdit
    ? employees.find((item) => item.id === this.employeeId)
    : undefined;
  protected readonly groups = employeeGroups;
  protected readonly statuses = employeeStatuses;
  protected readonly submitted = signal(false);
  protected readonly showSuccessMessage = signal(false);
  protected readonly maxBirthDate = new Date().toISOString().slice(0, 10);

  readonly employeeForm = this.formBuilder.nonNullable.group({
    username: [
      this.employee?.username ?? '',
      [Validators.required, Validators.minLength(3), Validators.pattern(/^[a-zA-Z0-9._-]+$/)],
    ],
    firstName: [this.employee?.firstName ?? '', [Validators.required, Validators.maxLength(50)]],
    lastName: [this.employee?.lastName ?? '', [Validators.required, Validators.maxLength(50)]],
    email: [this.employee?.email ?? '', [Validators.required, Validators.email]],
    birthDate: [this.employee?.birthDate.slice(0, 10) ?? '', Validators.required],
    basicSalary: [
      this.employee?.basicSalary ?? 0,
      [Validators.required, Validators.min(1)],
    ],
    status: [this.employee?.status ?? employeeStatuses[0], Validators.required],
    group: [this.employee?.group ?? employeeGroups[0], Validators.required],
    description: [this.employee?.description ?? '', [Validators.required, Validators.maxLength(500)]],
  });

  isFieldInvalid(field: EmployeeFormField): boolean {
    const control = this.employeeForm.controls[field];
    return control.invalid && (control.touched || this.submitted());
  }

  submit(): void {
    this.submitted.set(true);
    this.showSuccessMessage.set(false);
    this.employeeForm.markAllAsTouched();

    if (this.employeeForm.invalid) {
      return;
    }

    this.showSuccessMessage.set(true);
  }
}
