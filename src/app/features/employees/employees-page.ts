import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { DataTable } from '../../shared/components/data-table/data-table';
import { FilterSelect, FilterSelectOption } from '../../shared/components/filter-select/filter-select';
import { ToastService } from '../../shared/components/toast/toast.service';
import { AuthService } from '../auth/auth.service';
import { employeeGroups, employees, employeeStatuses } from './employee-data';

type EmployeeSortOrder = 'record-asc' | 'record-desc' | 'name-asc' | 'name-desc';

@Component({
  selector: 'app-employees-page',
  imports: [DataTable, FilterSelect, RouterLink],
  templateUrl: './employees-page.html',
})
export class EmployeesPage {
  private readonly authService = inject(AuthService);
  private readonly toastService = inject(ToastService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly groupOptions: readonly FilterSelectOption[] = [
    { label: 'All groups', value: '' },
    ...employeeGroups.map((group) => ({ label: group, value: group })),
  ];
  protected readonly statusOptions: readonly FilterSelectOption[] = [
    { label: 'All status', value: '' },
    ...employeeStatuses.map((status) => ({ label: status, value: status })),
  ];
  protected readonly sortOptions: readonly FilterSelectOption[] = [
    { label: 'Record: newest first', value: 'record-desc' },
    { label: 'Record: oldest first', value: 'record-asc' },
    { label: 'Name: A-Z', value: 'name-asc' },
    { label: 'Name: Z-A', value: 'name-desc' },
  ];
  protected readonly pageSizeOptions = [5, 10, 25, 50] as const;
  protected readonly openActionMenuId = signal<number | null>(null);
  protected readonly searchQuery = signal('');
  protected readonly selectedGroup = signal('');
  protected readonly selectedStatus = signal('');
  protected readonly sortOrder = signal<EmployeeSortOrder>('record-desc');
  protected readonly pageSize = signal(10);
  protected readonly currentPage = signal(1);

  protected readonly filteredEmployees = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const group = this.selectedGroup();
    const status = this.selectedStatus();

    const filtered = employees.filter((employee) => {
      const matchesSearch =
        query.length === 0 ||
        `${employee.firstName} ${employee.lastName} ${employee.username} ${employee.email}`
          .toLowerCase()
          .includes(query);
      const matchesGroup = group.length === 0 || employee.group === group;
      const matchesStatus = status.length === 0 || employee.status === status;

      return matchesSearch && matchesGroup && matchesStatus;
    });

    return filtered.sort((first, second) => {
      switch (this.sortOrder()) {
        case 'record-asc':
          return first.id - second.id;
        case 'record-desc':
          return second.id - first.id;
        case 'name-asc':
          return this.employeeName(first).localeCompare(this.employeeName(second));
        case 'name-desc':
          return this.employeeName(second).localeCompare(this.employeeName(first));
      }
    });
  });

  protected readonly pageCount = computed(() =>
    Math.max(1, Math.ceil(this.filteredEmployees().length / this.pageSize())),
  );
  protected readonly pageNumbers = computed(() =>
    Array.from({ length: this.pageCount() }, (_, index) => index + 1),
  );
  protected readonly hasActiveFilters = computed(
    () =>
      this.searchQuery().trim().length > 0 ||
      this.selectedGroup().length > 0 ||
      this.selectedStatus().length > 0 ||
      this.sortOrder() !== 'record-desc',
  );
  protected readonly employeesOnPage = computed(() => {
    const startIndex = (this.currentPage() - 1) * this.pageSize();
    return this.filteredEmployees().slice(startIndex, startIndex + this.pageSize());
  });
  protected readonly rangeStart = computed(() =>
    this.filteredEmployees().length === 0
      ? 0
      : (this.currentPage() - 1) * this.pageSize() + 1,
  );
  protected readonly rangeEnd = computed(() =>
    Math.min(this.currentPage() * this.pageSize(), this.filteredEmployees().length),
  );

  constructor() {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => this.restoreQueryState(params));
  }

  toggleActionMenu(employeeId: number): void {
    this.openActionMenuId.update((openId) => openId === employeeId ? null : employeeId);
  }

  updateSearch(event: Event): void {
    const input = event.target;
    if (input instanceof HTMLInputElement) {
      this.searchQuery.set(input.value);
      this.currentPage.set(1);
      this.syncQueryParams();
    }
  }

  selectGroup(group: string): void {
    this.selectedGroup.set(group);
    this.currentPage.set(1);
    this.syncQueryParams();
  }

  selectStatus(status: string): void {
    this.selectedStatus.set(status);
    this.currentPage.set(1);
    this.syncQueryParams();
  }

  updatePageSize(event: Event): void {
    const select = event.target;
    if (!(select instanceof HTMLSelectElement)) {
      return;
    }

    switch (select.value) {
      case '5':
        this.pageSize.set(5);
        break;
      case '10':
        this.pageSize.set(10);
        break;
      case '25':
        this.pageSize.set(25);
        break;
      case '50':
        this.pageSize.set(50);
        break;
      default:
        return;
    }

    this.currentPage.set(1);
    this.syncQueryParams();
  }

  selectSortOrder(sortOrder: string): void {
    switch (sortOrder) {
      case 'record-asc':
      case 'record-desc':
      case 'name-asc':
      case 'name-desc':
        this.sortOrder.set(sortOrder);
        this.currentPage.set(1);
        this.syncQueryParams();
        break;
    }
  }

  goToPage(page: number): void {
    this.currentPage.set(Math.min(Math.max(page, 1), this.pageCount()));
    this.syncQueryParams();
  }

  private restoreQueryState(params: ParamMap): void {
    this.searchQuery.set(params.get('search') ?? '');

    const group = params.get('group') ?? '';
    this.selectedGroup.set(
      this.groupOptions.some((option) => option.value === group) ? group : '',
    );

    const status = params.get('status') ?? '';
    this.selectedStatus.set(
      this.statusOptions.some((option) => option.value === status) ? status : '',
    );

    const sortOrder = params.get('sort');
    if (
      sortOrder === 'record-asc' ||
      sortOrder === 'record-desc' ||
      sortOrder === 'name-asc' ||
      sortOrder === 'name-desc'
    ) {
      this.sortOrder.set(sortOrder);
    } else {
      this.sortOrder.set('record-desc');
    }

    const requestedPageSize = Number(params.get('limit'));
    this.pageSize.set(
      this.pageSizeOptions.find((option) => option === requestedPageSize) ?? 10,
    );

    const requestedPage = Number(params.get('page'));
    const validPage = Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
    this.currentPage.set(Math.min(validPage, this.pageCount()));
  }

  private syncQueryParams(): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        search: this.searchQuery().trim() || null,
        group: this.selectedGroup() || null,
        status: this.selectedStatus() || null,
        sort: this.sortOrder() === 'record-desc' ? null : this.sortOrder(),
        page: this.currentPage() === 1 ? null : this.currentPage(),
        limit: this.pageSize() === 10 ? null : this.pageSize(),
      },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.selectedGroup.set('');
    this.selectedStatus.set('');
    this.sortOrder.set('record-desc');
    this.currentPage.set(1);
    this.syncQueryParams();
  }

  private employeeName(employee: (typeof employees)[number]): string {
    return `${employee.firstName} ${employee.lastName}`;
  }

  logout(): void {
    this.authService.logout();
    void this.router.navigateByUrl('/');
  }

  showDevelopmentNotice(): void {
    this.toastService.show('Feature is on Development', 'warning');
  }

  showDeleteError(): void {
    this.openActionMenuId.set(null);
    this.toastService.show('General Error, Please Wait a Moment', 'error');
  }

  formatSalary(salary: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(salary);
  }
}
