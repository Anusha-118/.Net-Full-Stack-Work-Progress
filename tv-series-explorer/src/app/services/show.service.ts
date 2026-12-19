
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Show } from '../models/show';
import { Episode } from '../models/episode';

@Injectable({
  providedIn: 'root'
})
export class ShowService {

  private apiUrl = 'https://api.tvmaze.com';

  constructor(private http: HttpClient) {}

  // Get all TV Shows
  getAllShows(): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.apiUrl}/shows?page=0`);
  }

  // Get Show Details by ID
  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(`${this.apiUrl}/shows/${id}`);
  }

  // Search TV Shows
  searchShows(name: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/search/shows?q=${encodeURIComponent(name)}`
    );
  }

  // Get Episodes by Show ID
  getEpisodesByShowId(id: number): Observable<Episode[]> {
    return this.http.get<Episode[]>(
      `${this.apiUrl}/shows/${id}/episodes`
    );
  }

}
