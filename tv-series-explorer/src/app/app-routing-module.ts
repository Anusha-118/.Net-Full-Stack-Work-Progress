
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './home/home';
import { Shows } from './shows/shows';
import { ShowDetails } from './show-details/show-details';
import { Episodes } from './episodes/episodes';

const routes: Routes = [

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: 'home',
    component: Home
  },

  {
    path: 'shows',
    component: Shows
  },

  {
    path: 'shows/:id/episodes',
    component: Episodes
  },

  {
    path: 'shows/:id',
    component: ShowDetails
  },

  {
    path: '**',
    redirectTo: 'home'
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
