import employeeGroupsJson from './data/employee-groups.json';
import employeeStatusesJson from './data/employee-statuses.json';
import employeesJson from './data/employees.json';

export interface Employee {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string;
  basicSalary: number;
  status: 'Active' | 'On Leave' | 'Inactive';
  group: string;
  description: string;
}

export const employeeGroups: readonly string[] = employeeGroupsJson as readonly string[];
export const employeeStatuses: readonly Employee['status'][] =
  employeeStatusesJson as readonly Employee['status'][];
export const employees: readonly Employee[] = employeesJson as readonly Employee[];
