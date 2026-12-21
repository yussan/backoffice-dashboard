import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { employeeGroups, employees, employeeStatuses } from './employee-data';

@Component({
  selector: 'app-employees-page',
  imports: [RouterLink],
  templateUrl: './employees-page.html',
})
export class EmployeesPage {
  protected readonly employees = signal(employees.slice(0, 10));
  protected readonly groups = employeeGroups;
  protected readonly statuses = employeeStatuses;
  protected readonly totalEmployees = employees.length;
  protected readonly openActionMenuId = signal<number | null>(null);

  toggleActionMenu(employeeId: number): void {
    this.openActionMenuId.update((openId) => openId === employeeId ? null : employeeId);
  }

  formatSalary(salary: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(salary);
  }
}
