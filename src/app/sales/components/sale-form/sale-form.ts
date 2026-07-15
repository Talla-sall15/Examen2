// Formulaire Vente : construit un panier (plusieurs produits) avant de valider la vente

import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, output, signal } from '@angular/core';

import { ProductStore } from '../../../products/store/product.store';
import { AuthService } from '../../../auth/services/auth.service';
import { CreateSaleDto } from '../../../core/models/sale';

interface CartLine {
  productId: number;
  libelle: string;
  prixUnitaire: number;
  quantite: number;
  stockDisponible: number;
}

@Component({
  selector: 'app-sale-form',
  imports: [CurrencyPipe],
  templateUrl: './sale-form.html',
  styleUrl: './sale-form.css',
})
export class SaleForm {
  protected readonly productStore = inject(ProductStore);
  private readonly auth = inject(AuthService);

  readonly saved = output<CreateSaleDto>();

  readonly selectedProductId = signal<number | null>(null);
  readonly quantity = signal(1);
  readonly cart = signal<CartLine[]>([]);
  readonly errorMessage = signal<string | null>(null);

  readonly total = computed(() =>
    this.cart().reduce((sum, line) => sum + line.quantite * line.prixUnitaire, 0),
  );

  onSelectProduct(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedProductId.set(select.value ? Number(select.value) : null);
  }

  onQuantityChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.quantity.set(Number(input.value) || 1);
  }

  addToCart(): void {
    this.errorMessage.set(null);
    const productId = this.selectedProductId();
    const quantite = this.quantity();

    if (!productId || quantite <= 0) {
      return;
    }

    const product = this.productStore.products().find((item) => item.id === productId);
    if (!product) {
      return;
    }

    const alreadyInCart = this.cart().find((line) => line.productId === productId);
    const totalRequested = quantite + (alreadyInCart?.quantite ?? 0);

    if (totalRequested > product.qte) {
      this.errorMessage.set(`Stock insuffisant pour ${product.libelle} (disponible : ${product.qte}).`);
      return;
    }

    if (alreadyInCart) {
      this.cart.update((lines) =>
        lines.map((line) =>
          line.productId === productId ? { ...line, quantite: totalRequested } : line,
        ),
      );
    } else {
      this.cart.update((lines) => [
        ...lines,
        {
          productId: product.id,
          libelle: product.libelle,
          prixUnitaire: product.prix,
          quantite,
          stockDisponible: product.qte,
        },
      ]);
    }

    this.quantity.set(1);
  }

  removeLine(productId: number): void {
    this.cart.update((lines) => lines.filter((line) => line.productId !== productId));
  }

  validateSale(): void {
    const currentUser = this.auth.currentUser();
    if (!currentUser || this.cart().length === 0) {
      return;
    }

    const payload: CreateSaleDto = {
      items: this.cart().map((line) => ({ productId: line.productId, quantite: line.quantite })),
      userId: currentUser.id,
      userNom: currentUser.nom,
    };

    this.saved.emit(payload);
    this.cart.set([]);
  }
}
