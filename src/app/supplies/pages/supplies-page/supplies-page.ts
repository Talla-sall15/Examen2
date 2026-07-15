// Page Approvisionnement : affiche le total investi, le formulaire et l'historique

import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';

import { SupplyForm } from '../../components/supply-form/supply-form';
import { SupplyList } from '../../components/supply-list/supply-list';
import { SupplyStore } from '../../store/supply.store';
import { CreateSupplyDto } from '../../../core/models/supply';

@Component({
  selector: 'app-supplies-page',
  imports: [SupplyForm, SupplyList, CurrencyPipe],
  templateUrl: './supplies-page.html',
  styleUrl: './supplies-page.css',
})
export class SuppliesPage {
  readonly store = inject(SupplyStore);

  async createSupply(payload: CreateSupplyDto): Promise<void> {
    await this.store.createSupply(payload);
  }
}
