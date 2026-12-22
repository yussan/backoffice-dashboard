import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DataTable } from '../../shared/components/data-table/data-table';
import { AuthService } from '../auth/auth.service';
import { employeeGroups, employees, employeeStatuses } from './employee-data';

type EmployeeSortOrder = 'record-asc' | 'record-desc' | 'name-asc' | 'name-desc';

@Component({
  selector: 'app-employees-page',
  imports: [DataTable, RouterLink],
  templateUrl: './employees-page.html',
})
export class EmployeesPage {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly pageSize = 10;

  protected readonly groups = employeeGroups;
  protected readonly statuses = employeeStatuses;
  protected readonly openActionMenuId = signal<number | null>(null);
  protected readonly searchQuery = signal('');
  protected readonly selectedGroup = signal('');
  protected readonly selectedStatus = signal('');
  protected readonly sortOrder = signal<EmployeeSortOrder>('record-desc');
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
    Math.max(1, Math.ceil(this.filteredEmployees().length / this.pageSize)),
  );
  protected readonly pageNumbers = computed(() =>
    Array.from({ length: this.pageCount() }, (_, index) => index + 1),
  );
  protected readonly employeesOnPage = computed(() => {
    const startIndex = (this.currentPage() - 1) * this.pageSize;
    return this.filteredEmployees().slice(startIndex, startIndex + this.pageSize);
  });
  protected readonly rangeStart = computed(() =>
    this.filteredEmployees().length === 0 ? 0 : (this.currentPage() - 1) * this.pageSize + 1,
  );
  protected readonly rangeEnd = computed(() =>
    Math.min(this.currentPage() * this.pageSize, this.filteredEmployees().length),
  );

  toggleActionMenu(employeeId: number): void {
    this.openActionMenuId.update((openId) => openId === employeeId ? null : employeeId);
  }

  updateSearch(event: Event): void {
    const input = event.target;
    if (input instanceof HTMLInputElement) {
      this.searchQuery.set(input.value);
      this.currentPage.set(1);
    }
  }

  updateGroup(event: Event): void {
    const select = event.target;
    if (select instanceof HTMLSelectElement) {
      this.selectedGroup.set(select.value);
      this.currentPage.set(1);
    }
  }

  updateStatus(event: Event): void {
    const select = event.target;
    if (select instanceof HTMLSelectElement) {
      this.selectedStatus.set(select.value);
      this.currentPage.set(1);
    }
  }

  updateSortOrder(event: Event): void {
    const select = event.target;
    if (!(select instanceof HTMLSelectElement)) {
      return;
    }

    switch (select.value) {
      case 'record-asc':
      case 'record-desc':
      case 'name-asc':
      case 'name-desc':
        this.sortOrder.set(select.value);
        this.currentPage.set(1);
        break;
    }
  }

  goToPage(page: number): void {
    this.currentPage.set(Math.min(Math.max(page, 1), this.pageCount()));
  }

  private employeeName(employee: (typeof employees)[number]): string {
    return `${employee.firstName} ${employee.lastName}`;
  }

  logout(): void {
    this.authService.logout();
    void this.router.navigateByUrl('/');
  }

  formatSalary(salary: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(salary);
  }
}
