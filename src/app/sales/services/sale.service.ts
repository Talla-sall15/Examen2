// Service Vente : consultation de l'historique + creation d'une nouvelle vente

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CreateSaleDto, Sale } from '../../core/models/sale';

@Injectable({ providedIn: 'root' })
export class SaleService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/ventes';

  findAll() {
    return this.http.get<Sale[]>(this.apiUrl);
  }

  create(payload: CreateSaleDto) {
    return this.http.post<Sale>(this.apiUrl, payload);
  }
}
