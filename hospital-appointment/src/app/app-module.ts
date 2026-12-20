import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

import { Header } from './header/header';
import { Home } from './home/home';
import { Appointments } from './appointments/appointments';
import { AppointmentForm } from './appointment-form/appointment-form';
import { AppointmentList } from './appointment-list/appointment-list';
import { AppointmentCard } from './appointment-card/appointment-card';
import { AppointmentSummary } from './appointment-summary/appointment-summary';
import { Footer } from './footer/footer';

@NgModule({
  declarations: [
    App,
    Header,
    Home,
    Appointments,
    AppointmentForm,
    AppointmentList,
    AppointmentCard,
    AppointmentSummary,
    Footer
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App]
})
export class AppModule {}
