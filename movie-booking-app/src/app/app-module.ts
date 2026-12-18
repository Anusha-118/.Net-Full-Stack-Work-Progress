
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

import { Header } from './header/header';
import { Movies } from './movies/movies';
import { MovieCard } from './movie-card/movie-card';
import { Footer } from './footer/footer';

import { MovieHighlight } from './directives/movie-highlight';
import { TrendingMovie } from './directives/trending-movie';

import { DiscountPipe } from './pipes/discount-pipe';
import { MovieDurationPipe } from './pipes/movie-duration-pipe';

@NgModule({
  declarations: [
    App,
    Header,
    Movies,
    MovieCard,
    Footer,
    MovieHighlight,
    TrendingMovie,
    DiscountPipe,
    MovieDurationPipe
  ],

  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],

  providers: [
    provideBrowserGlobalErrorListeners()
  ],

  bootstrap: [App]
})
export class AppModule {}
