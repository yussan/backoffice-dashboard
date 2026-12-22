import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { EmployeesPage } from './employees-page';

describe('EmployeesPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeesPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('filters the list by group and status', () => {
    const fixture = TestBed.createComponent(EmployeesPage);
    fixture.detectChanges();

    const selects = fixture.nativeElement.querySelectorAll('select') as NodeListOf<HTMLSelectElement>;
    selects[0].value = 'Engineering';
    selects[0].dispatchEvent(new Event('change'));
    selects[1].value = 'Active';
    selects[1].dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBeGreaterThan(0);
    expect(fixture.nativeElement.textContent).toContain('of 4 employees');
  });

  it('moves between pages and resets to the first page when searching', () => {
    const fixture = TestBed.createComponent(EmployeesPage);
    fixture.detectChanges();

    const nextPage = fixture.nativeElement.querySelector(
      'button[aria-label="Next page"]',
    ) as HTMLButtonElement;
    nextPage.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Showing 11-20');

    const search = fixture.nativeElement.querySelector('input[type="search"]') as HTMLInputElement;
    search.value = 'no matching employee';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Showing 0-0');
    expect(fixture.nativeElement.textContent).toContain('No employees match these filters.');
  });
});
