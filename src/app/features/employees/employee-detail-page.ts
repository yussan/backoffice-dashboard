import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { employees } from './employee-data';

@Component({
  selector: 'app-employee-detail-page',
  imports: [RouterLink],
  templateUrl: './employee-detail-page.html',
})
export class EmployeeDetailPage {
  private readonly employeeId = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  protected readonly employee = employees.find((item) => item.id === this.employeeId);

  formatSalary(salary: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(salary);
  }
}
