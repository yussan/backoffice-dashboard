import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Button } from '../../shared/components/button/button';
import { FilterSelect, FilterSelectOption } from '../../shared/components/filter-select/filter-select';
import { FormField } from '../../shared/components/form-field/form-field';
import { TextInput } from '../../shared/components/text-input/text-input';
import { ToastService } from '../../shared/components/toast/toast.service';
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
  imports: [Button, FilterSelect, FormField, ReactiveFormsModule, RouterLink, TextInput],
  templateUrl: './employee-form-page.html',
})
export class EmployeeFormPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly toastService = inject(ToastService);
  private readonly employeeId = Number(this.route.snapshot.paramMap.get('id'));

  protected readonly isEdit = this.route.snapshot.url.at(-1)?.path === 'edit';
  protected readonly employee = this.isEdit
    ? employees.find((item) => item.id === this.employeeId)
    : undefined;
  protected readonly groupOptions: readonly FilterSelectOption[] = employeeGroups.map((group) => ({
    label: group,
    value: group,
  }));
  protected readonly statusOptions: readonly FilterSelectOption[] = employeeStatuses.map((status) => ({
    label: status,
    value: status,
  }));
  protected readonly submitted = signal(false);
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

  selectGroup(group: string): void {
    const control = this.employeeForm.controls.group;
    control.setValue(group);
    control.markAsDirty();
    control.markAsTouched();
  }

  selectStatus(status: string): void {
    const selectedStatus = employeeStatuses.find((option) => option === status);
    if (selectedStatus === undefined) {
      throw new Error(`Unsupported employee status: ${status}`);
    }

    const control = this.employeeForm.controls.status;
    control.setValue(selectedStatus);
    control.markAsDirty();
    control.markAsTouched();
  }

  submit(): void {
    this.submitted.set(true);
    this.employeeForm.markAllAsTouched();

    if (this.employeeForm.invalid) {
      return;
    }

    this.toastService.show('Success data saved');
    void this.router.navigateByUrl('/employees');
  }
}
