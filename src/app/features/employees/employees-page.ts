import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DataTable } from '../../shared/components/data-table/data-table';
import { AuthService } from '../auth/auth.service';
import { employeeGroups, employees, employeeStatuses } from './employee-data';

@Component({
  selector: 'app-employees-page',
  imports: [DataTable, RouterLink],
  templateUrl: './employees-page.html',
})
export class EmployeesPage {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly employees = signal(employees.slice(0, 10));
  protected readonly groups = employeeGroups;
  protected readonly statuses = employeeStatuses;
  protected readonly totalEmployees = employees.length;
  protected readonly openActionMenuId = signal<number | null>(null);

  toggleActionMenu(employeeId: number): void {
    this.openActionMenuId.update((openId) => openId === employeeId ? null : employeeId);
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
