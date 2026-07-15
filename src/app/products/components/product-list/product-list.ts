// Composant de presentation : affiche le tableau des produits, n'a pas de logique metier

import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';

import { Product } from '../../../core/models/product';
import { CategoryStore } from '../../../categories/store/category.store';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  protected readonly categoryStore = inject(CategoryStore);

  readonly products = input.required<Product[]>();
  readonly loading = input(false);

  readonly edit = output<Product>();
  readonly remove = output<number>();
}
