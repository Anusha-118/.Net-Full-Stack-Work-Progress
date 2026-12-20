import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Appointment } from '../appointment.model';

@Component({
  selector: 'app-appointment-list',
  standalone: false,
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css'
})
export class AppointmentList {

  @Input() appointments: Appointment[] = [];

  @Output() appointmentCancelled = new EventEmitter<number>();

  searchText: string = '';
  selectedDepartment: string = '';

  departments: string[] = [
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Neurology'
  ];

  get filteredAppointments(): Appointment[] {
    return this.appointments.filter(appointment => {
      const matchesName = appointment.patientName
        .toLowerCase()
        .includes(this.searchText.toLowerCase());

      const matchesDepartment =
        !this.selectedDepartment ||
        appointment.department === this.selectedDepartment;

      return matchesName && matchesDepartment;
    });
  }

  cancelAppointment(id: number): void {
    this.appointmentCancelled.emit(id);
  }
}
