import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Forgetpassword } from './forgetpassword/forgetpassword';
import { Dashboard } from './dashboard/dashboard';
import { SidemenuPage } from './sidemenu/sidemenu';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'register', loadComponent: () => import('./staffregister/staffregister').then(m => m.Staffregister) },
  { path: 'forget-password', component: Forgetpassword },
  { path: 'dashboard', component: Dashboard },//canActivate: [AuthGuard] },
  { path: 'sidemenu', component: SidemenuPage },
  { path: '**', redirectTo: '' },
];
