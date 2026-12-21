
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Application } from '../../services/application';
import { JobApplication } from '../../models/job-application';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './applications.html',
  styleUrl: './applications.css'
})
export class Applications implements OnInit {

  applications: JobApplication[] = [];

  searchTerm = '';
  selectedRole = '';

  constructor(private applicationService: Application) {}

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    this.applications = this.applicationService.getAllApplications();
  }

  get filteredApplications(): JobApplication[] {
    return this.applications.filter(application => {

      const name = application.personalInformation.fullName.toLowerCase();

      const matchesName = name.includes(this.searchTerm.toLowerCase());

      const matchesRole =
        this.selectedRole === '' ||
        application.professionalInformation.jobRole === this.selectedRole;

      return matchesName && matchesRole;
    });
  }

  deleteApplication(id: number): void {
    if (confirm('Are you sure you want to delete this application?')) {
      this.applicationService.deleteApplication(id);
      this.loadApplications();
    }
  }

}
