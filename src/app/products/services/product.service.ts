// Service Produit : appels HTTP CRUD vers /api/products (le fake backend simule le serveur)

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CreateProductDto, Product } from '../../core/models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/products';

  findAll() {
    return this.http.get<Product[]>(this.apiUrl);
  }

  findById(id: number) {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  create(payload: CreateProductDto) {
    return this.http.post<Product>(this.apiUrl, payload);
  }

  update(product: Product) {
    return this.http.put<Product>(`${this.apiUrl}/${product.id}`, product);
  }

  delete(id: number) {
    return this.http.delete<{ success: boolean }>(`${this.apiUrl}/${id}`);
  }
}
