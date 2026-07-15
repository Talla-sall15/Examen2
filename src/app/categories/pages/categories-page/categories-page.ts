// Page Categories : relie le store, le formulaire et la liste des categories

import { Component, inject, signal } from '@angular/core';
import { Category, CreateCategoryDto } from '../../../core/models/category';
import { CategoryForm } from '../../components/category-form/category-form';
import { CategoryList } from '../../components/category-list/category-list';
import { CategoryStore } from '../../store/category.store';

@Component({
  selector: 'app-categories-page',
  imports: [CategoryForm, CategoryList],
  templateUrl: './categories-page.html',
  styleUrl: './categories-page.css',
})
export class CategoriesPage {
  readonly store = inject(CategoryStore);
  readonly selectedCategory = signal<Category | null>(null);

  selectCategory(category: Category): void {
    this.selectedCategory.set(category);
  }

  async saveCategory(payload: CreateCategoryDto | Category): Promise<void> {
    if ('id' in payload) {
      await this.store.updateCategory(payload);
    } else {
      await this.store.createCategory(payload);
    }
    this.selectedCategory.set(null);
  }

  async deleteCategory(id: number): Promise<void> {
    if (!confirm('Supprimer cette categorie ?')) {
      return;
    }
    await this.store.deleteCategory(id);
  }
}
