import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  hospitalName: string = 'City Care Hospital';
  contactNumber: string = '+91 9876543210';
  email: string = 'care@citycarehospital.com';
  address: string = 'Hyderabad, Telangana, India';
  currentYear: number = 2026;
}
