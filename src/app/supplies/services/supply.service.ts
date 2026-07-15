// Service Approvisionnement : consultation de l'historique + creation d'une reception de stock

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CreateSupplyDto, Supply } from '../../core/models/supply';

@Injectable({ providedIn: 'root' })
export class SupplyService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/approvisionnements';

  findAll() {
    return this.http.get<Supply[]>(this.apiUrl);
  }

  create(payload: CreateSupplyDto) {
    return this.http.post<Supply>(this.apiUrl, payload);
  }
}
