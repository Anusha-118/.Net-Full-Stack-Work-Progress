
import { Injectable } from '@angular/core';
import { JobApplication } from '../models/job-application';

@Injectable({
  providedIn: 'root'
})
export class Application {

  private applications: JobApplication[] = [];
  private nextId = 1;

  // Add new application
  addApplication(application: Omit<JobApplication, 'id'>): void {
    const newApplication: JobApplication = {
      id: this.nextId++,
      ...application
    };

    this.applications.push(newApplication);
  }

  // Get all applications
  getAllApplications(): JobApplication[] {
    return this.applications;
  }

  // Get application by ID
  getApplicationById(id: number): JobApplication | undefined {
    return this.applications.find(
      application => application.id === id
    );
  }

  // Delete application
  deleteApplication(id: number): void {
    this.applications = this.applications.filter(
      application => application.id !== id
    );
  }

}
