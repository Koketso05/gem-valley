import { Routes } from '@angular/router';
import { EventsPageComponent } from './events-page/events-page.component';

export const routes: Routes = [
  {
    path: '',
     title: 'Community Events',
    component: EventsPageComponent
  }
];
