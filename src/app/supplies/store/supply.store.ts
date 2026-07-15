// Store Approvisionnement : charge l'historique, recharge les produits (stock) apres reception

import { computed, inject, Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { CreateSupplyDto, Supply } from '../../core/models/supply';
import { SupplyService } from '../services/supply.service';
import { ProductStore } from '../../products/store/product.store';

@Injectable({ providedIn: 'root' })
export class SupplyStore {
  private readonly supplyService = inject(SupplyService);
  private readonly productStore = inject(ProductStore);

  readonly suppliesResource = httpResource<Supply[]>(() => '/api/approvisionnements');

  readonly supplies = computed(() =>
    [...(this.suppliesResource.value() ?? [])].sort((a, b) => (a.date < b.date ? 1 : -1)),
  );

  readonly isLoading = computed(() => this.suppliesResource.isLoading());

  readonly totalInvested = computed(() =>
    this.supplies().reduce((total, supply) => total + supply.quantite * supply.prixAchat, 0),
  );

  async createSupply(payload: CreateSupplyDto): Promise<void> {
    await firstValueFrom(this.supplyService.create(payload));
    this.suppliesResource.reload();
    this.productStore.productsResource.reload();
  }
}
