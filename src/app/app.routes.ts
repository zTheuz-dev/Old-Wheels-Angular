import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Events } from './pages/events/events';
import { Gallery } from './pages/gallery/gallery';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'evento', component: Events },
  { path: 'galeria', component: Gallery },
  { path: '**', redirectTo: '' }
];