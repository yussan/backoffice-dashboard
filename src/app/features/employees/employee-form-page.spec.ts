import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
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

  it('shows validation confirmation when all fields are valid', () => {
    const fixture = TestBed.createComponent(EmployeeFormPage);
    const page = fixture.componentInstance;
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
    expect(fixture.nativeElement.querySelector('[role="status"]')?.textContent).toContain('Form is valid');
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
});
