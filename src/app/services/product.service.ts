import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { IProduct, IProductResponse } from '../models/product.model';


@Injectable({
  providedIn: 'root'
})
export class productService {

  private http = inject(HttpClient);
  private baseUrl = 'https://dummyjson.com';

  getAll(): Observable<IProduct[]> {
    return this.http.get<IProductResponse>(`${this.baseUrl}/products`)
    .pipe(map(res => res.products));  
  }
  getById(id: number): Observable<IProduct> {
    return this.http.get<IProduct>(`${this.baseUrl}/products/${id}`);
  }}
  
