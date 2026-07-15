// Store Produit : charge les produits (httpResource) et expose recherche, filtre categorie, totaux

import { computed, inject, Injectable, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { CreateProductDto, Product } from '../../core/models/product';
import { ProductService } from '../services/product.service';

@Injectable({ providedIn: 'root' })
export class ProductStore {
  private readonly productService = inject(ProductService);

  readonly search = signal('');
  readonly categoryFilter = signal<number | null>(null);

  readonly productsResource = httpResource<Product[]>(() => '/api/products');

  readonly products = computed(() => this.productsResource.value() ?? []);

  readonly filteredProducts = computed(() => {
    const term = this.search().trim().toLowerCase();
    const categoryId = this.categoryFilter();

    return this.products().filter((product) => {
      const matchesTerm = !term || product.libelle.toLowerCase().includes(term);
      const matchesCategory = categoryId === null || product.categoryId === categoryId;
      return matchesTerm && matchesCategory;
    });
  });

  readonly totalProducts = computed(() => this.products().length);

  readonly stockValue = computed(() =>
    this.products().reduce((total, product) => total + product.prix * product.qte, 0),
  );

  readonly lowStockCount = computed(
    () => this.products().filter((product) => product.qte <= 5).length,
  );

  readonly isLoading = computed(() => this.productsResource.isLoading());

  setSearch(value: string): void {
    this.search.set(value);
  }

  setCategoryFilter(categoryId: number | null): void {
    this.categoryFilter.set(categoryId);
  }

  async createProduct(payload: CreateProductDto): Promise<void> {
    await firstValueFrom(this.productService.create(payload));
    this.productsResource.reload();
  }

  async updateProduct(product: Product): Promise<void> {
    await firstValueFrom(this.productService.update(product));
    this.productsResource.reload();
  }

  async deleteProduct(id: number): Promise<void> {
    await firstValueFrom(this.productService.delete(id));
    this.productsResource.reload();
  }
}
