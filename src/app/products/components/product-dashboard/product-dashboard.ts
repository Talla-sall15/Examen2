// Composant de presentation : indicateurs cles (nombre de produits, valeur du stock, stock bas)

import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-product-dashboard',
  imports: [CurrencyPipe],
  templateUrl: './product-dashboard.html',
  styleUrl: './product-dashboard.css',
})
export class ProductDashboard {
  readonly totalProducts = input.required<number>();
  readonly stockValue = input.required<number>();
  readonly lowStockCount = input(0);
}
