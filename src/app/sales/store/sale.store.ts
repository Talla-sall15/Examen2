// Store Vente : charge l'historique des ventes, recharge aussi les produits (stock) apres une vente

import { computed, inject, Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { CreateSaleDto, Sale } from '../../core/models/sale';
import { SaleService } from '../services/sale.service';
import { ProductStore } from '../../products/store/product.store';

@Injectable({ providedIn: 'root' })
export class SaleStore {
  private readonly saleService = inject(SaleService);
  private readonly productStore = inject(ProductStore);

  readonly salesResource = httpResource<Sale[]>(() => '/api/ventes');

  readonly sales = computed(() =>
    [...(this.salesResource.value() ?? [])].sort((a, b) => (a.date < b.date ? 1 : -1)),
  );

  readonly isLoading = computed(() => this.salesResource.isLoading());

  readonly totalRevenue = computed(() =>
    this.sales().reduce((total, sale) => total + sale.total, 0),
  );

  async createSale(payload: CreateSaleDto): Promise<void> {
    await firstValueFrom(this.saleService.create(payload));
    this.salesResource.reload();
    this.productStore.productsResource.reload();
  }
}
