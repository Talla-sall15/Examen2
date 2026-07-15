// Formulaire Approvisionnement : choisir un produit + quantite recue + prix d'achat + fournisseur

import { Component, computed, inject, output, signal } from '@angular/core';
import { FormField, form, min, required } from '@angular/forms/signals';

import { ProductStore } from '../../../products/store/product.store';
import { AuthService } from '../../../auth/services/auth.service';
import { CreateSupplyDto } from '../../../core/models/supply';

interface SupplyFormModel {
  productId: number | null;
  quantite: number;
  prixAchat: number;
  fournisseur: string;
}

const emptySupplyForm = (): SupplyFormModel => ({
  productId: null,
  quantite: 1,
  prixAchat: 0,
  fournisseur: '',
});

@Component({
  selector: 'app-supply-form',
  imports: [FormField],
  templateUrl: './supply-form.html',
  styleUrl: './supply-form.css',
})
export class SupplyForm {
  protected readonly productStore = inject(ProductStore);
  private readonly auth = inject(AuthService);

  readonly saved = output<CreateSupplyDto>();

  readonly model = signal<SupplyFormModel>(emptySupplyForm());

  readonly supplyForm = form(this.model, (path) => {
    required(path.quantite, { message: 'La quantite est obligatoire.' });
    min(path.quantite, 1, { message: 'La quantite doit etre superieure a 0.' });
    required(path.prixAchat, { message: "Le prix d'achat est obligatoire." });
    min(path.prixAchat, 0, { message: 'Le prix ne peut pas etre negatif.' });
    required(path.fournisseur, { message: 'Le fournisseur est obligatoire.' });
  });

  readonly isInvalid = computed(
    () =>
      !this.model().productId ||
      this.supplyForm.quantite().invalid() ||
      this.supplyForm.prixAchat().invalid() ||
      this.supplyForm.fournisseur().invalid(),
  );

  onProductChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.model.update((current) => ({
      ...current,
      productId: select.value ? Number(select.value) : null,
    }));
  }

  submit(event: SubmitEvent): void {
    event.preventDefault();

    const currentUser = this.auth.currentUser();
    if (this.isInvalid() || !currentUser || !this.model().productId) {
      return;
    }

    const value = this.model();
    const payload: CreateSupplyDto = {
      productId: value.productId!,
      quantite: Number(value.quantite),
      prixAchat: Number(value.prixAchat),
      fournisseur: value.fournisseur.trim(),
      userId: currentUser.id,
      userNom: currentUser.nom,
    };

    this.saved.emit(payload);
    this.model.set(emptySupplyForm());
  }
}
