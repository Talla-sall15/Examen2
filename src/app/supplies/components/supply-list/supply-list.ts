// Composant de presentation : affiche l'historique des approvisionnements

import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Supply } from '../../../core/models/supply';

@Component({
  selector: 'app-supply-list',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './supply-list.html',
  styleUrl: './supply-list.css',
})
export class SupplyList {
  readonly supplies = input.required<Supply[]>();
  readonly loading = input(false);
}
