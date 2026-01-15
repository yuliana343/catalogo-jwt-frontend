import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'http://localhost:8080/products';

  constructor(private http: HttpClient) {}

  getByCategory(categoryId: number) {
    return this.http.get<Product[]>(`${this.apiUrl}/category/${categoryId}`);
  }
}
