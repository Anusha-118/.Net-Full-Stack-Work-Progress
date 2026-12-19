import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ShowService } from '../services/show.service';
import { Show } from '../models/show';

@Component({
  selector: 'app-shows',
  standalone: false,
  templateUrl: './shows.html',
  styleUrl: './shows.css'
})
export class Shows implements OnInit {

  shows: Show[] = [];
  filteredShows: Show[] = [];

  loading = false;
  errorMessage = '';

  searchTerm = '';
  selectedLanguage = '';
  selectedGenre = '';
  selectedRating = '';
  selectedStatus = '';

  constructor(
    private showService: ShowService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getAllShows();
  }

  getAllShows(): void {
    this.loading = true;
    this.errorMessage = '';

    this.showService.getAllShows().subscribe({
      next: (data) => {
        this.shows = data;
        this.applyFilters();
        this.loading = false;

        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Failed to load TV shows. Please try again.';
        this.loading = false;

        this.cdr.detectChanges();
      }
    });
  }

  searchShows(): void {
    const name = this.searchTerm.trim();

    if (!name) {
      this.applyFilters();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.showService.searchShows(name).subscribe({
      next: (data) => {
        this.shows = data.map(item => item.show);
        this.applyFilters();
        this.loading = false;

        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Unable to search TV shows.';
        this.loading = false;

        this.cdr.detectChanges();
      }
    });
  }

  applyFilters(): void {
    this.filteredShows = this.shows.filter(show => {

      const languageMatch =
        !this.selectedLanguage ||
        show.language === this.selectedLanguage;

      const genreMatch =
        !this.selectedGenre ||
        show.genres.some(genre =>
          genre.toLowerCase().includes(this.selectedGenre.toLowerCase())
        );

      const rating = show.rating?.average;

      const ratingMatch =
        !this.selectedRating ||
        (this.selectedRating === 'high' &&
          rating !== null && rating !== undefined && rating >= 8) ||
        (this.selectedRating === 'medium' &&
          rating !== null && rating !== undefined && rating >= 6 && rating < 8) ||
        (this.selectedRating === 'low' &&
          rating !== null && rating !== undefined && rating < 6) ||
        (this.selectedRating === 'unrated' &&
          (rating === null || rating === undefined));

      const statusMatch =
        !this.selectedStatus ||
        show.status === this.selectedStatus;

      return languageMatch && genreMatch && ratingMatch && statusMatch;
    });
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedLanguage = '';
    this.selectedGenre = '';
    this.selectedRating = '';
    this.selectedStatus = '';

    this.getAllShows();
  }
}
