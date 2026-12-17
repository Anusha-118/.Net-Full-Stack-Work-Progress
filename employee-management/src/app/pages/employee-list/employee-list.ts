
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  position: string;
  status: string;
}

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {

  employees: Employee[] = [
    { id: 101, name: 'Rahul Sharma', email: 'rahul@gmail.com', department: 'IT', position: 'Software Developer', status: 'Active' },
    { id: 102, name: 'Priya Reddy', email: 'priya@gmail.com', department: 'HR', position: 'HR Manager', status: 'Active' },
    { id: 103, name: 'Arjun Kumar', email: 'arjun@gmail.com', department: 'Finance', position: 'Accountant', status: 'Active' },
    { id: 104, name: 'Sneha Patel', email: 'sneha@gmail.com', department: 'Marketing', position: 'Marketing Executive', status: 'Active' },
    { id: 105, name: 'Vikram Rao', email: 'vikram@gmail.com', department: 'IT', position: 'UI Designer', status: 'On Leave' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employees = this.employees.filter(
        employee => employee.id !== id
      );
    }
  }

  editEmployee(employee: Employee): void {
    alert('Edit employee: ' + employee.name);
  }

  addEmployee(): void {
    alert('Add Employee feature selected');
  }
}
