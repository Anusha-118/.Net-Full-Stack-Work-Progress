
import { Injectable } from '@angular/core';

export interface User {
  email: string;
  role: 'ADMIN' | 'EMPLOYEE';
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private users: User[] = [
    {
      email: 'admin@gmail.com',
      role: 'ADMIN',
      name: 'Admin'
    },
    {
      email: 'employee@gmail.com',
      role: 'EMPLOYEE',
      name: 'Employee'
    }
  ];

  login(email: string, password: string): User | null {

    if (email === 'admin@gmail.com' && password === 'Admin@123') {
      const user = this.users[0];
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      return user;
    }

    if (email === 'employee@gmail.com' && password === 'Employee@123') {
      const user = this.users[1];
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      return user;
    }

    return null;
  }

  getUser(): User | null {
    const user = localStorage.getItem('loggedInUser');
    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  hasRole(role: string): boolean {
    return this.getUser()?.role === role;
  }

  logout(): void {
    localStorage.removeItem('loggedInUser');
  }
}
