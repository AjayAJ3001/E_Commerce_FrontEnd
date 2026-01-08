import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    imageUrl: string;
    category: string;
    isOffer: boolean;
    originalPrice?: number;
}

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private apiUrl = 'http://localhost:3000/api/products';

    constructor(private http: HttpClient) { }

    getProducts(): Observable<Product[]> {
        return this.http.get<Product[]>(this.apiUrl);
    }

    getProductsByCategory(category: string): Observable<Product[]> {
        if (!category) {
            return this.getProducts();
        }
        return this.http.get<Product[]>(`${this.apiUrl}/category/${category}`);
    }

    getOfferProducts(): Observable<Product[]> {
        return this.http.get<Product[]>(`${this.apiUrl}/offers`);
    }
}
