import { Routes } from '@angular/router';
import { LoginPage } from './features/auth/login-page';
import { EmployeesPage } from './features/employees/employees-page';
import { EmployeeDetailPage } from './features/employees/employee-detail-page';

export const routes: Routes = [
  { path: '', component: LoginPage, title: 'BackOffice - Login' },
  { path: 'employees', component: EmployeesPage, title: 'BackOffice - Employees' },
  { path: 'employees/:id', component: EmployeeDetailPage, title: 'BackOffice - Employee Details' },
  { path: '**', redirectTo: '' },
];
