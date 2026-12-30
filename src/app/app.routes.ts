import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Books } from './books/books';
import { Spa } from './spa/spa';
import { Api } from './api';
import { About } from './about/about';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'books', component: Books },
  { path: 'book/:id', component: Spa },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
];