
import { Component } from '@angular/core';

export interface Movie {
  id: number;
  name: string;
  poster: string;
  language: string;
  genre: string;
  description: string;
  releaseDate: string;
  duration: number;
  ticketPrice: number;
  discount: number;
  rating: number;
  availableSeats: number;
  status: string;
  showTimings: string[];
}

@Component({
  selector: 'app-movies',
  standalone: false,
  templateUrl: './movies.html',
  styleUrl: './movies.css',
})
export class Movies {

  selectedLanguage = 'All';
  selectedStatus = 'All';

  movies: Movie[] = [
    {
      id: 1,
      name: 'Kalki 2898 AD',
      poster: 'https://static.moviecrow.com/gallery/20240625/230568-Kalki%202898%20AD%20Prabhas%20Bhairava%20Bounty%20Hunter%20Super%20Hero%20Character.jpg',
      language: 'Telugu',
      genre: 'Sci-Fi Action',
      description: 'In a futuristic world, Bhairava and his companions face an extraordinary battle to protect the future of humanity.',
      releaseDate: '2024-06-27',
      duration: 181,
      ticketPrice: 350,
      discount: 15,
      rating: 8.2,
      availableSeats: 0,
      status: 'Housefull',
      showTimings: ['9:00 AM', '1:00 PM', '5:00 PM']
    },
    {
      id: 2,
      name: 'Baahubali 2',
      poster: 'https://m.media-amazon.com/images/M/MV5BNDA4MWM5MWEtMjFlNy00YjI5LTk2OGMtYTFlZmRkM2NhN2E0XkEyXkFqcGc%40._V1_.jpg',
      language: 'Telugu',
      genre: 'Epic Action Drama',
      description: 'Amarendra Baahubali and Mahendra Baahubali fight for justice, love and the throne of Mahishmati.',
      releaseDate: '2017-04-28',
      duration: 167,
      ticketPrice: 300,
      discount: 10,
      rating: 8.2,
      availableSeats: 35,
      status: 'Coming Soon',
      showTimings: ['10:00 AM', '2:00 PM', '6:00 PM']
    },
    {
      id: 3,
      name: 'Hi Nanna',
      poster: 'https://m.media-amazon.com/images/M/MV5BMzRmOTQxOTUtOTM2OS00OTBiLTg3ZGItM2JmZDkxOGQ1MzIxXkEyXkFqcGc%40._V1_.jpg',
      language: 'Telugu',
      genre: 'Romantic Drama',
      description: 'A loving father tells his daughter a beautiful story about love, family and the mystery of her mother.',
      releaseDate: '2023-12-07',
      duration: 155,
      ticketPrice: 250,
      discount: 10,
      rating: 8.2,
      availableSeats: 50,
      status: 'Now Showing',
      showTimings: ['10:30 AM', '2:30 PM', '6:30 PM']
    },
    {
      id: 4,
      name: 'Sita Ramam',
      poster: 'https://image.tmdb.org/t/p/w780/g3hk2wEeIsTGhh7JvK8yWFVR7ue.jpg',
      language: 'Telugu',
      genre: 'Romantic Drama',
      description: 'A mysterious letter connects Lieutenant Ram and Sita in a timeless story of love and sacrifice.',
      releaseDate: '2022-08-05',
      duration: 163,
      ticketPrice: 220,
      discount: 15,
      rating: 8.5,
      availableSeats: 40,
      status: 'Now Showing',
      showTimings: ['9:30 AM', '1:30 PM', '5:30 PM']
    },
    {
      id: 5,
      name: 'Hanuman',
      poster: 'https://www.cinejosh.com/newsimg/newsmainimg/hanu-man-to-release-in-foreign-languages_b_2301240117.jpg',
      language: 'Telugu',
      genre: 'Superhero Fantasy',
      description: 'A young man receives extraordinary powers and becomes a superhero who protects his village from evil.',
      releaseDate: '2024-01-12',
      duration: 158,
      ticketPrice: 280,
      discount: 20,
      rating: 7.8,
      availableSeats: 55,
      status: 'Now Showing',
      showTimings: ['10:00 AM', '2:00 PM', '6:00 PM']
    },
    {
      id: 6,
      name: 'Saripodhaa Sanivaaram',
      poster: 'https://cdn.myportfolio.com/9fd5290e2109e08ffd62f3f8f39a7073/a70caa5b-bcd0-43bb-895f-2be93301ad54_rw_1920.jpg?h=b977b824c20b68ad1826ccde94dbab4f',
      language: 'Telugu',
      genre: 'Action Thriller',
      description: 'Surya controls his anger throughout the week but unleashes it every Saturday against injustice.',
      releaseDate: '2024-08-29',
      duration: 172,
      ticketPrice: 260,
      discount: 10,
      rating: 7.2,
      availableSeats: 30,
      status: 'Now Showing',
      showTimings: ['11:00 AM', '3:00 PM', '7:00 PM']
    },
    {
      id: 7,
      name: 'Lucky Baskhar',
      poster: 'https://img.republicworld.com/all_images/MV5BMjEzN2ZjYjUtZTI3NC00MzMyLWJiNDAtMDBiZGEzNTBiY2RkXkEyXkFqcGc%40._V1_-1730447568636.webp',
      language: 'Telugu',
      genre: 'Crime Thriller',
      description: 'A middle-class bank employee gets involved in a world of money, ambition and unexpected events.',
      releaseDate: '2024-10-31',
      duration: 148,
      ticketPrice: 240,
      discount: 15,
      rating: 8.0,
      availableSeats: 65,
      status: 'Now Showing',
      showTimings: ['9:00 AM', '1:00 PM', '5:00 PM']
    },
    {
      id: 8,
      name: 'Ala Vaikunthapurramuloo',
      poster: 'https://m.media-amazon.com/images/M/MV5BZTc0NmYzNzAtMTFiZC00Y2ZjLTk2ZTYtMTIyYWNkYTIxNGU3XkEyXkFqcGc%40._V1_.jpg',
      language: 'Telugu',
      genre: 'Family Comedy Drama',
      description: 'A young man discovers the truth about his birth and finds himself caught between two families.',
      releaseDate: '2020-01-12',
      duration: 165,
      ticketPrice: 200,
      discount: 10,
      rating: 7.3,
      availableSeats: 70,
      status: 'Now Showing',
      showTimings: ['10:30 AM', '2:30 PM', '6:30 PM']
    }
  ];

  get languages(): string[] {
    return ['All', ...new Set(this.movies.map(movie => movie.language))];
  }

  get filteredMovies(): Movie[] {
    return this.movies.filter(movie => {
      const languageMatch =
        this.selectedLanguage === 'All' ||
        movie.language === this.selectedLanguage;

      const statusMatch =
        this.selectedStatus === 'All' ||
        movie.status === this.selectedStatus;

      return languageMatch && statusMatch;
    });
  }

  bookTicket(movie: Movie): void {
    if (movie.availableSeats > 0 && movie.status === 'Now Showing') {
      movie.availableSeats--;

      if (movie.availableSeats === 0) {
        movie.status = 'Housefull';
      }

      alert('Ticket booked successfully for ' + movie.name);
    }
  }
}
