import { Component, EventEmitter, Output, ViewChild, ElementRef } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Appointment } from '../appointment.model';

@Component({
  selector: 'app-appointment-form',
  standalone: false,
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css'
})
export class AppointmentForm {

  @Output() appointmentBooked = new EventEmitter<Appointment>();

  @ViewChild('appointmentNgForm')
  appointmentNgForm!: NgForm;

  @ViewChild('patientNameInput')
  patientNameInput!: ElementRef;

  private nextId: number = 1;

  minDate: string = new Date().toISOString().split('T')[0];

  departments: string[] = [
    'General Medicine',
    'Cardiology',
    'Dermatology',
    'Orthopedics',
    'Neurology'
  ];

  doctors: { [key: string]: string[] } = {
    'General Medicine': ['Dr. Rahul', 'Dr. Priya'],
    'Cardiology': ['Dr. Arjun', 'Dr. Meera'],
    'Dermatology': ['Dr. Sneha', 'Dr. Kiran'],
    'Orthopedics': ['Dr. Ramesh', 'Dr. Anil'],
    'Neurology': ['Dr. Kavya', 'Dr. Vikram']
  };

  doctorList: string[] = [];

  appointment = this.createEmptyAppointment();

  private createEmptyAppointment() {
    return {
      patientName: '',
      email: '',
      phone: '',
      age: null as number | null,
      gender: '',
      department: '',
      doctorName: '',
      appointmentDate: '',
      appointmentTime: '',
      reason: '',
      termsAccepted: false
    };
  }

  updateDoctors(): void {
    this.doctorList = this.doctors[this.appointment.department] || [];
    this.appointment.doctorName = '';
  }

  submitAppointment(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    const newAppointment: Appointment = {
      id: this.nextId++,
      patientName: this.appointment.patientName,
      email: this.appointment.email,
      phone: this.appointment.phone,
      age: this.appointment.age!,
      gender: this.appointment.gender,
      department: this.appointment.department,
      doctorName: this.appointment.doctorName,
      appointmentDate: this.appointment.appointmentDate,
      appointmentTime: this.appointment.appointmentTime,
      reason: this.appointment.reason,
      status: 'Confirmed'
    };

    this.appointmentBooked.emit(newAppointment);

    alert('Appointment booked successfully!');

    this.resetAppointmentForm();
  }

  resetAppointmentForm(): void {
    this.appointment = this.createEmptyAppointment();
    this.doctorList = [];

    if (this.appointmentNgForm) {
      this.appointmentNgForm.resetForm(this.appointment);
    }
  }

  focusPatientName(): void {
    this.patientNameInput.nativeElement.focus();
  }
}
