// Store Categorie : charge les categories et expose le libelle d'une categorie par id

import { computed, inject, Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { Category, CreateCategoryDto } from '../../core/models/category';
import { CategoryService } from '../services/category.service';

@Injectable({ providedIn: 'root' })
export class CategoryStore {
  private readonly categoryService = inject(CategoryService);

  readonly categoriesResource = httpResource<Category[]>(() => '/api/categories');

  readonly categories = computed(() => this.categoriesResource.value() ?? []);
  readonly isLoading = computed(() => this.categoriesResource.isLoading());

  categoryLabel(id: number | null): string {
    if (id === null) {
      return 'Sans categorie';
    }
    return this.categories().find((category) => category.id === id)?.libelle ?? 'Inconnue';
  }

  async createCategory(payload: CreateCategoryDto): Promise<void> {
    await firstValueFrom(this.categoryService.create(payload));
    this.categoriesResource.reload();
  }

  async updateCategory(category: Category): Promise<void> {
    await firstValueFrom(this.categoryService.update(category));
    this.categoriesResource.reload();
  }

  async deleteCategory(id: number): Promise<void> {
    await firstValueFrom(this.categoryService.delete(id));
    this.categoriesResource.reload();
  }
}
