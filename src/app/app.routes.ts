import { Routes } from '@angular/router';
import { CoreLayoutComponent } from './core/layout/core-layout/core-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: CoreLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./features/home/home.routes').then(m => m.routes)
      },
      {
        path: 'about',
        loadChildren: () =>
          import('./features/about/about.routes').then(m => m.routes)
      },
      {
        path: 'events',
        loadChildren: () =>
          import('./features/events/events.routes').then(m => m.routes)
      },
      {
        path: 'news',
        loadChildren: () =>
          import('./features/news/news.routes').then(m => m.routes)
      },
      {
        path: 'members',
        loadChildren: () =>
          import('./features/members/members.routes').then(m => m.routes)
      },
      {
        path: 'gallery',
        loadChildren: () =>
          import('./features/gallery/gallery.routes').then(m => m.routes)
      },
      {
        path: 'contact',
        loadChildren: () =>
          import('./features/contact/contact.routes').then(m => m.routes)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
