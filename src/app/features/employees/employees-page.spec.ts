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

    const groupFilter = fixture.nativeElement.querySelector(
      'button[aria-label="Filter by group"]',
    ) as HTMLButtonElement;
    groupFilter.click();
    fixture.detectChanges();

    const groupSearch = fixture.nativeElement.querySelector(
      'input[aria-label="Search groups"]',
    ) as HTMLInputElement;
    groupSearch.value = 'engineer';
    groupSearch.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const engineeringOption = fixture.nativeElement.querySelector(
      'button[role="option"][aria-label="Engineering"]',
    ) as HTMLButtonElement;
    engineeringOption.click();
    fixture.detectChanges();

    const statusFilter = fixture.nativeElement.querySelector(
      'button[aria-label="Filter by status"]',
    ) as HTMLButtonElement;
    statusFilter.click();
    fixture.detectChanges();

    const activeOption = fixture.nativeElement.querySelector(
      'button[role="option"][aria-label="Active"]',
    ) as HTMLButtonElement;
    activeOption.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBeGreaterThan(0);
    expect(fixture.nativeElement.textContent).toContain('of 4 employees');
  });

  it('closes an open filter when clicking outside it', () => {
    const fixture = TestBed.createComponent(EmployeesPage);
    fixture.detectChanges();

    const groupFilter = fixture.nativeElement.querySelector(
      'button[aria-label="Filter by group"]',
    ) as HTMLButtonElement;
    groupFilter.click();
    fixture.detectChanges();
    expect(groupFilter.getAttribute('aria-expanded')).toBe('true');

    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();

    expect(groupFilter.getAttribute('aria-expanded')).toBe('false');
  });

  it('moves between pages and resets to the first page when searching', () => {
    const fixture = TestBed.createComponent(EmployeesPage);
    fixture.detectChanges();

    const pageSize = fixture.nativeElement.querySelector(
      'select[aria-label="Rows per page"]',
    ) as HTMLSelectElement;
    pageSize.value = '5';
    pageSize.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBe(5);

    const nextPage = fixture.nativeElement.querySelector(
      'button[aria-label="Next page"]',
    ) as HTMLButtonElement;
    nextPage.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Showing 6-10');

    const search = fixture.nativeElement.querySelector('input[type="search"]') as HTMLInputElement;
    search.value = 'no matching employee';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Showing 0-0');
    expect(fixture.nativeElement.textContent).toContain('No employees match these filters.');
  });

  it('shows reset filters after a filter changes and restores the default list', () => {
    const fixture = TestBed.createComponent(EmployeesPage);
    fixture.detectChanges();

    const search = fixture.nativeElement.querySelector(
      'input[placeholder="Search employee..."]',
    ) as HTMLInputElement;
    search.value = 'olivia';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const resetButton = fixture.nativeElement.querySelector(
      'button[aria-label="Reset filters"]',
    ) as HTMLButtonElement;
    expect(resetButton).toBeTruthy();

    resetButton.click();
    fixture.detectChanges();

    expect(
      (fixture.nativeElement.querySelector('input[placeholder="Search employee..."]') as HTMLInputElement).value,
    ).toBe('');
    expect(fixture.nativeElement.textContent).toContain('Showing 1-10 of 100 employees');
    expect(fixture.nativeElement.textContent).not.toContain('Reset filters');
  });
});
