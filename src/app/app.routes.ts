import { Routes } from '@angular/router';
import { LoginPage } from './features/auth/login-page';
import { EmployeesPage } from './features/employees/employees-page';
import { EmployeeFormPage } from './features/employees/employee-form-page';
import { EmployeeDetailPage } from './features/employees/employee-detail-page';
import { authGuard } from './features/auth/auth.guard';

export const routes: Routes = [
  { path: '', component: LoginPage, title: 'BackOffice - Login', pathMatch: 'full' },
  { path: 'employees', component: EmployeesPage, title: 'BackOffice - Employees', pathMatch: 'full', canActivate: [authGuard] },
  { path: 'employees/add', component: EmployeeFormPage, title: 'BackOffice - Add Employee', pathMatch: 'full', canActivate: [authGuard] },
  { path: 'employees/:id/edit', component: EmployeeFormPage, title: 'BackOffice - Edit Employee', pathMatch: 'full', canActivate: [authGuard] },
  { path: 'employees/:id', component: EmployeeDetailPage, title: 'BackOffice - Employee Details', pathMatch: 'full', canActivate: [authGuard] },
  { path: 'employess/add', redirectTo: 'employees/add', pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
