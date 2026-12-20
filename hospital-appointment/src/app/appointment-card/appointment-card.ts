import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Appointment } from '../appointment.model';

@Component({
  selector: 'app-appointment-card',
  standalone: false,
  templateUrl: './appointment-card.html',
  styleUrl: './appointment-card.css'
})
export class AppointmentCard {

  @Input() appointment!: Appointment;

  @Output() cancel = new EventEmitter<number>();

  cancelAppointment(): void {
    this.cancel.emit(this.appointment.id);
  }
}
