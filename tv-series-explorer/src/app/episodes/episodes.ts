
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ShowService } from '../services/show.service';
import { Episode } from '../models/episode';

@Component({
  selector: 'app-episodes',
  standalone: false,
  styleUrl: './episodes.css',
  templateUrl: './episodes.html',
})
export class Episodes implements OnInit {

  episodes: Episode[] = [];
  showId = 0;
  loading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private showService: ShowService
  ) {}

  ngOnInit(): void {
    this.showId = Number(this.route.snapshot.paramMap.get('id'));
    this.getEpisodes();
  }

  getEpisodes(): void {
    this.loading = true;

    this.showService.getEpisodesByShowId(this.showId).subscribe({
      next: (data) => {
        this.episodes = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load episodes.';
        this.loading = false;
      }
    });
  }
}
