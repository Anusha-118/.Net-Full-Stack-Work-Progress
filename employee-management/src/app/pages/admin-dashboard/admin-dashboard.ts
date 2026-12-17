
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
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
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  adminName = 'Admin';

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

  get totalEmployees(): number {
    return this.employees.length;
  }

  get activeEmployees(): number {
    return this.employees.filter(
      employee => employee.status === 'Active'
    ).length;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  addEmployee(): void {
    alert('Add Employee feature selected');
  }

  editEmployee(employee: Employee): void {
    alert('Edit Employee: ' + employee.name);
  }

  deleteEmployee(id: number): void {
    const confirmDelete = confirm('Are you sure you want to delete this employee?');

    if (confirmDelete) {
      this.employees = this.employees.filter(
        employee => employee.id !== id
      );
    }
  }
}
