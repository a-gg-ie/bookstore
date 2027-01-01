import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';



@Injectable({
    providedIn: 'root',
})
export class Api {
    constructor(private http: HttpClient) { }
    getBooks() {
        return this.http.get('/gutendex/books/');
    }
    getBookById(id: string) {
        return this.http.get(`/gutendex/books/${id}/`);
    }

}