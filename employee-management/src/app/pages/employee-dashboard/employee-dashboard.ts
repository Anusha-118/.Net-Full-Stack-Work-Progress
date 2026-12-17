
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

interface Task {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  status: string;
}

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard {

  employeeName = 'Employee';
  employeeEmail = '';
  employeeRole = 'Software Developer';
  department = 'Information Technology';

  tasks: Task[] = [
    {
      id: 1,
      title: 'Complete Angular Assignment',
      description: 'Develop employee management application using Angular.',
      dueDate: '20 Dec 2026',
      status: 'In Progress'
    },
    {
      id: 2,
      title: 'Update Employee Records',
      description: 'Review and update employee information.',
      dueDate: '21 Dec 2026',
      status: 'Pending'
    },
    {
      id: 3,
      title: 'Prepare Project Documentation',
      description: 'Complete technical documentation for the project.',
      dueDate: '18 Dec 2026',
      status: 'Completed'
    },
    {
      id: 4,
      title: 'Attend Team Meeting',
      description: 'Discuss project progress with the development team.',
      dueDate: '22 Dec 2026',
      status: 'Pending'
    }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    const user = this.authService.getUser();

    if (user) {
      this.employeeName = user.name;
      this.employeeEmail = user.email;
    }
  }

  get completedTasks(): number {
    return this.tasks.filter(
      task => task.status === 'Completed'
    ).length;
  }

  get pendingTasks(): number {
    return this.tasks.filter(
      task => task.status === 'Pending'
    ).length;
  }

  get inProgressTasks(): number {
    return this.tasks.filter(
      task => task.status === 'In Progress'
    ).length;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
