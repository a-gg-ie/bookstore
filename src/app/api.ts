import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';



@Injectable({
    providedIn: 'root',
})
export class Api {
    constructor(private http: HttpClient) { }
    getBooks() {
        return this.http.get('https://gutendex.com/books/');
    }
    getBookById(id: string) {
        return this.http.get(`https://gutendex.com/books/${id}/`);
    }

}