import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TestBed } from '@angular/core/testing';
import { EmployeeDetailPage } from './employee-detail-page';
import { EmployeesPage } from './employees-page';
import { ToastService } from '../../shared/components/toast/toast.service';

describe('EmployeesPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeesPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  describe('EmployeesPage query parameters', () => {
    beforeEach(async () => {
      await TestBed.configureTestingModule({
        providers: [
          provideRouter([
            { path: 'employees', component: EmployeesPage },
            { path: 'employees/:id', component: EmployeeDetailPage },
          ]),
        ],
      }).compileComponents();
    });

    it('restores and synchronizes filters, page, and page size with the URL', async () => {
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl(
        '/employees?search=olivia&sort=name-asc&page=2&limit=5',
      );
      harness.detectChanges();

      const pageElement = harness.routeNativeElement;
      const searchInput = pageElement?.querySelector<HTMLInputElement>(
        'input[placeholder="Search employee..."]',
      );
      const pageSizeSelect = pageElement?.querySelector<HTMLSelectElement>(
        'select[aria-label="Rows per page"]',
      );
      expect(searchInput?.value).toBe('olivia');
      expect(pageSizeSelect?.value).toBe('5');
      expect(pageElement?.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('2');
      expect(pageElement?.textContent).toContain('Showing 6-7 of 7 employees');

      const page = harness.routeDebugElement?.componentInstance as EmployeesPage;
      page.goToPage(1);
      await harness.fixture.whenStable();

      const router = TestBed.inject(Router);
      const queryParams = router.parseUrl(router.url).queryParams;
      expect(queryParams['search']).toBe('olivia');
      expect(queryParams['sort']).toBe('name-asc');
      expect(queryParams['limit']).toBe('5');
      expect(queryParams['page']).toBeUndefined();

      page.selectGroup('Engineering');
      page.selectStatus('Active');
      await harness.fixture.whenStable();

      const filteredParams = router.parseUrl(router.url).queryParams;
      expect(filteredParams['group']).toBe('Engineering');
      expect(filteredParams['status']).toBe('Active');

      page.resetFilters();
      await harness.fixture.whenStable();

      const resetParams = router.parseUrl(router.url).queryParams;
      expect(resetParams['search']).toBeUndefined();
      expect(resetParams['group']).toBeUndefined();
      expect(resetParams['status']).toBeUndefined();
      expect(resetParams['sort']).toBeUndefined();
    });

    it('keeps the employee list query when opening details and returning', async () => {
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl(
        '/employees?search=olivia&sort=name-asc&page=2&limit=5',
      );
      harness.detectChanges();

      const actionButton = harness.routeNativeElement?.querySelector<HTMLButtonElement>(
        'button[aria-label^="Actions for"]',
      );
      actionButton?.click();
      harness.detectChanges();

      const detailLink = Array.from(
        harness.routeNativeElement?.querySelectorAll<HTMLAnchorElement>(
          'a[role="menuitem"]',
        ) ?? [],
      ).find((link) => link.textContent?.trim() === 'View details');
      detailLink?.click();
      await harness.fixture.whenStable();
      harness.detectChanges();

      const okButton = Array.from(
        harness.routeNativeElement?.querySelectorAll<HTMLAnchorElement>('a') ?? [],
      ).find((link) => link.textContent?.trim() === 'OK');
      okButton?.click();
      await harness.fixture.whenStable();

      const router = TestBed.inject(Router);
      const queryParams = router.parseUrl(router.url).queryParams;
      expect(router.url.split('?')[0]).toBe('/employees');
      expect(queryParams['search']).toBe('olivia');
      expect(queryParams['sort']).toBe('name-asc');
      expect(queryParams['page']).toBe('2');
      expect(queryParams['limit']).toBe('5');
    });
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

  it('shows a warning toast when unavailable header features are clicked', () => {
    const fixture = TestBed.createComponent(EmployeesPage);
    const toastService = TestBed.inject(ToastService);
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll('nav button');
    const notificationButton = fixture.nativeElement.querySelector(
      'button[aria-label="Notifications"]',
    ) as HTMLButtonElement;

    (buttons[0] as HTMLButtonElement).click();
    expect(toastService.currentToast()).toEqual(
      expect.objectContaining({
        message: 'Feature is on Development',
        type: 'warning',
      }),
    );

    (buttons[1] as HTMLButtonElement).click();
    expect(toastService.currentToast()?.type).toBe('warning');

    notificationButton.click();
    expect(toastService.currentToast()?.type).toBe('warning');
    toastService.dismiss();
  });

  it('shows an error toast when the delete action is clicked', () => {
    const fixture = TestBed.createComponent(EmployeesPage);
    const toastService = TestBed.inject(ToastService);
    fixture.detectChanges();

    const actionButton = fixture.nativeElement.querySelector(
      'button[aria-label^="Actions for"]',
    ) as HTMLButtonElement;
    actionButton.click();
    fixture.detectChanges();

    const deleteButton = fixture.nativeElement.querySelector(
      '[role="menu"] button[role="menuitem"]',
    ) as HTMLButtonElement;
    deleteButton.click();
    fixture.detectChanges();

    expect(toastService.currentToast()?.message).toBe(
      'General Error, Please Wait a Moment',
    );
    expect(toastService.currentToast()?.type).toBe('error');
    expect(actionButton.getAttribute('aria-expanded')).toBe('false');
    toastService.dismiss();
  });
});
