import { Component, ViewChild } from '@angular/core';
import { Appointment } from '../appointment.model';
import { AppointmentForm } from '../appointment-form/appointment-form';

@Component({
  selector: 'app-appointments',
  standalone: false,
  templateUrl: './appointments.html',
  styleUrl: './appointments.css'
})
export class Appointments {

  appointments: Appointment[] = [];

  @ViewChild(AppointmentForm)
  appointmentForm!: AppointmentForm;

  addAppointment(appointment: Appointment): void {
    this.appointments.push(appointment);
  }

  cancelAppointment(id: number): void {
    const appointment = this.appointments.find(
      item => item.id === id
    );

    if (appointment) {
      appointment.status = 'Cancelled';
    }
  }

  clearAppointmentForm(): void {
    this.appointmentForm.resetAppointmentForm();
  }

  focusPatientName(): void {
    this.appointmentForm.focusPatientName();
  }
}
