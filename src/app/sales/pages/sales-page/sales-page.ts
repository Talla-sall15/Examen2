// Page Ventes : affiche le chiffre d'affaires, le formulaire de vente et l'historique

import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';

import { SaleForm } from '../../components/sale-form/sale-form';
import { SaleList } from '../../components/sale-list/sale-list';
import { SaleStore } from '../../store/sale.store';
import { CreateSaleDto } from '../../../core/models/sale';

@Component({
  selector: 'app-sales-page',
  imports: [SaleForm, SaleList, CurrencyPipe],
  templateUrl: './sales-page.html',
  styleUrl: './sales-page.css',
})
export class SalesPage {
  readonly store = inject(SaleStore);
  readonly errorMessage = signal<string | null>(null);

  async createSale(payload: CreateSaleDto): Promise<void> {
    this.errorMessage.set(null);
    try {
      await this.store.createSale(payload);
    } catch {
      this.errorMessage.set(
        'La vente a echoue : stock insuffisant sur un des produits ou erreur serveur.',
      );
    }
  }
}
