// Service Categorie : appels HTTP CRUD vers /api/categories

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Category, CreateCategoryDto } from '../../core/models/category';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/categories';

  findAll() {
    return this.http.get<Category[]>(this.apiUrl);
  }

  create(payload: CreateCategoryDto) {
    return this.http.post<Category>(this.apiUrl, payload);
  }

  update(category: Category) {
    return this.http.put<Category>(`${this.apiUrl}/${category.id}`, category);
  }

  delete(id: number) {
    return this.http.delete<{ success: boolean }>(`${this.apiUrl}/${id}`);
  }
}
