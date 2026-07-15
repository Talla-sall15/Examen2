// Page Produits : relie le store, le formulaire et la liste + gere recherche/filtre categorie

import { Component, inject, signal } from '@angular/core';

import { CreateProductDto, Product } from '../../../core/models/product';
import { ProductDashboard } from '../../components/product-dashboard/product-dashboard';
import { ProductForm } from '../../components/product-form/product-form';
import { ProductList } from '../../components/product-list/product-list';
import { ProductStore } from '../../store/product.store';
import { CategoryStore } from '../../../categories/store/category.store';

@Component({
  selector: 'app-products-page',
  imports: [ProductDashboard, ProductForm, ProductList],
  templateUrl: './products-page.html',
  styleUrl: './products-page.css',
})
export class ProductsPage {
  readonly store = inject(ProductStore);
  readonly categoryStore = inject(CategoryStore);
  readonly selectedProduct = signal<Product | null>(null);

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.store.setSearch(input.value);
  }

  onCategoryFilterChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.store.setCategoryFilter(select.value ? Number(select.value) : null);
  }

  selectProduct(product: Product): void {
    this.selectedProduct.set(product);
  }

  async saveProduct(payload: CreateProductDto | Product): Promise<void> {
    if ('id' in payload) {
      await this.store.updateProduct(payload);
    } else {
      await this.store.createProduct(payload);
    }

    this.selectedProduct.set(null);
  }

  async deleteProduct(id: number): Promise<void> {
    if (!confirm('Supprimer ce produit ?')) {
      return;
    }

    await this.store.deleteProduct(id);
  }
}
