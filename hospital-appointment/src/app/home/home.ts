import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  hospitalName: string = 'City Care Hospital';

  description: string = 'Providing quality healthcare with experienced doctors, modern facilities and compassionate patient care.';

  hospitalImage: string = 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200';

  constructor(private router: Router) {}

  bookAppointment(): void {
    this.router.navigate(['/appointments']);
  }
}
