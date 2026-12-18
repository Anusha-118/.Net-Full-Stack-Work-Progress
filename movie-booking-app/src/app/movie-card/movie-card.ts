import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Movie } from '../movies/movies';

@Component({
  selector: 'app-movie-card',
  standalone: false,
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCard {

  @Input() movie!: Movie;

  @Output() book = new EventEmitter<Movie>();

  bookMovie(): void {
    this.book.emit(this.movie);
  }

  get ratingColor(): string {
    if (this.movie.rating >= 8) {
      return 'green';
    } else if (this.movie.rating >= 5) {
      return 'orange';
    } else {
      return 'red';
    }
  }
}
