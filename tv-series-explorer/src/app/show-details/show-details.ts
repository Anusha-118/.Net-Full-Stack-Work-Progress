
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ShowService } from '../services/show.service';
import { Show } from '../models/show';

@Component({
  selector: 'app-show-details',
  standalone: false,
  styleUrl: './show-details.css',
  templateUrl: './show-details.html',
})
export class ShowDetails implements OnInit {

  show: Show | null = null;
  loading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private showService: ShowService
  ) {}

  ngOnInit(): void {
    this.getShowDetails();
  }

  getShowDetails(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.loading = true;

    this.showService.getShowById(id).subscribe({
      next: (data) => {
        this.show = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load show details.';
        this.loading = false;
      }
    });
  }
}
