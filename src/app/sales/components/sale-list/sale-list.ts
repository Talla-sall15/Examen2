// Composant de presentation : affiche l'historique des ventes

import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Sale } from '../../../core/models/sale';

@Component({
  selector: 'app-sale-list',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './sale-list.html',
  styleUrl: './sale-list.css',
})
export class SaleList {
  readonly sales = input.required<Sale[]>();
  readonly loading = input(false);
}
