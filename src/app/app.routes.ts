import { Routes } from '@angular/router';
import { RegisterPageComponent } from './pages/register/register-page.component';
import { PlayPageComponent } from './pages/play/play-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'register', pathMatch: 'full' },
  { path: 'register', component: RegisterPageComponent, title: 'クイズ登録' },
  { path: 'play', component: PlayPageComponent, title: 'クイズ出題' },
  { path: '**', redirectTo: 'register' },
];
