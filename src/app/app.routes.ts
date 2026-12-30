import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Books } from './books/books';
import { Spa } from './spa/spa';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'books', component: Books },
  { path: 'book/:id', component: Spa },
];