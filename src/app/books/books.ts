import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../api';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-books',
  styleUrl: './books.css',
  templateUrl: './books.html',
})
export class Product {
  cards: any[] = [];
  constructor(private api_service: Api, private cdr: ChangeDetectorRef) {}
  ngOnInit() {
  this.api_service.getBooks().subscribe((res: any) => {
    this.cards = res.results;   // this line
    this.cdr.detectChanges();
  });
}
}