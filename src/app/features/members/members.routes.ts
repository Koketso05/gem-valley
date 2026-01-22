import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';
import { MembersPageComponent } from './members-page/members-page.component';

export const routes: Routes = [
  {
    path: '',
    title: 'Members',
    canActivate: [authGuard],
    component: MembersPageComponent
  }
];
