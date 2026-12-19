
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

import { Header } from './header/header';
import { Home } from './home/home';
import { Shows } from './shows/shows';
import { ShowCard } from './show-card/show-card';
import { ShowDetails } from './show-details/show-details';
import { Episodes } from './episodes/episodes';
import { Footer } from './footer/footer';

import { RatingStatusPipe } from './pipes/rating-status-pipe';
import { RuntimeFormatPipe } from './pipes/runtime-format-pipe';
import { GenreFormatPipe } from './pipes/genre-format-pipe';
import { ShortDescriptionPipe } from './pipes/short-description-pipe';
import { ShowStatusPipe } from './pipes/show-status-pipe';

@NgModule({
  declarations: [
    App,
    Header,
    Home,
    Shows,
    ShowCard,
    ShowDetails,
    Episodes,
    Footer,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShortDescriptionPipe,
    ShowStatusPipe,
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],

  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],

  bootstrap: [App],
})
export class AppModule {}
