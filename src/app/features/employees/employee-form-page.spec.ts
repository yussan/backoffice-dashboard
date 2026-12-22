import { provideRouter, Router } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ToastService } from '../../shared/components/toast/toast.service';
import { EmployeeFormPage } from './employee-form-page';

describe('EmployeeFormPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeFormPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('marks required fields invalid when submitted empty', () => {
    const fixture = TestBed.createComponent(EmployeeFormPage);
    const page = fixture.componentInstance;

    page.submit();

    expect(page.employeeForm.invalid).toBe(true);
    expect(page.isFieldInvalid('username')).toBe(true);
    expect(page.isFieldInvalid('email')).toBe(true);
  });

  it('shows a success toast and redirects when all fields are valid', () => {
    const fixture = TestBed.createComponent(EmployeeFormPage);
    const page = fixture.componentInstance;
    const toastService = TestBed.inject(ToastService);
    const navigateSpy = vi
      .spyOn(TestBed.inject(Router), 'navigateByUrl')
      .mockResolvedValue(true);
    page.employeeForm.setValue({
      username: 'jane.doe',
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane.doe@example.com',
      birthDate: '1990-01-01',
      basicSalary: 6000000,
      status: 'Active',
      group: 'Engineering',
      description: 'Employee record.',
    });

    page.submit();
    fixture.detectChanges();

    expect(page.employeeForm.valid).toBe(true);
    expect(toastService.currentToast()?.message).toBe('Success data saved');
    expect(toastService.currentToast()?.type).toBe('default');
    expect(navigateSpy).toHaveBeenCalledWith('/employees');
    toastService.dismiss();
  });

  it('binds reusable text and number inputs to the form', () => {
    const fixture = TestBed.createComponent(EmployeeFormPage);
    const page = fixture.componentInstance;
    fixture.detectChanges();

    const usernameInput = fixture.nativeElement.querySelector(
      'app-text-input input#username',
    ) as HTMLInputElement;
    usernameInput.value = 'jane.doe';
    usernameInput.dispatchEvent(new Event('input'));

    const salaryInput = fixture.nativeElement.querySelector(
      'app-text-input input#basicSalary',
    ) as HTMLInputElement;
    salaryInput.value = '6250000';
    salaryInput.dispatchEvent(new Event('input'));

    expect(page.employeeForm.controls.username.value).toBe('jane.doe');
    expect(page.employeeForm.controls.basicSalary.value).toBe(6250000);
  });

  it('binds reusable filter selects to the group and status form controls', () => {
    const fixture = TestBed.createComponent(EmployeeFormPage);
    const page = fixture.componentInstance;
    fixture.detectChanges();

    const selectOption = (label: string, optionsId: string): string => {
      const selectButton = fixture.nativeElement.querySelector(
        `button[aria-label="${label}"]`,
      ) as HTMLButtonElement;
      selectButton.click();
      fixture.detectChanges();

      const option = fixture.nativeElement.querySelector(
        `#${optionsId} [role="option"]:nth-child(2)`,
      ) as HTMLButtonElement;
      const value = option.getAttribute('aria-label') ?? '';
      option.click();
      fixture.detectChanges();
      return value;
    };

    const group = selectOption('Group', 'group-options');
    const status = selectOption('Status', 'status-options');

    expect(page.employeeForm.controls.group.value).toBe(group);
    expect(page.employeeForm.controls.status.value).toBe(status);
    expect(page.employeeForm.controls.group.dirty).toBe(true);
    expect(page.employeeForm.controls.status.dirty).toBe(true);
  });
});
