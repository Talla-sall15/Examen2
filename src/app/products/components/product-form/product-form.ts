// Formulaire Produit : Signal Forms pour les champs texte + gestion manuelle de la categorie et de l'image

import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { FormField, form, maxLength, min, required } from '@angular/forms/signals';

import { CreateProductDto, Product } from '../../../core/models/product';
import { CategoryStore } from '../../../categories/store/category.store';

const emptyProductForm = (): Omit<CreateProductDto, 'image'> => ({
  libelle: '',
  prix: 0,
  qte: 0,
  datePeremption: '',
  categoryId: null,
});

@Component({
  selector: 'app-product-form',
  imports: [FormField],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  protected readonly categoryStore = inject(CategoryStore);

  readonly product = input<Product | null>(null);

  readonly saved = output<CreateProductDto | Product>();
  readonly cancelled = output<void>();

  readonly model = signal(emptyProductForm());
  readonly imagePreview = signal<string | null>(null);

  readonly productForm = form(this.model, (path) => {
    required(path.libelle, { message: 'Le libelle est obligatoire.' });
    maxLength(path.libelle, 80, { message: 'Maximum 80 caracteres.' });
    required(path.prix, { message: 'Le prix est obligatoire.' });
    min(path.prix, 1, { message: 'Le prix doit etre superieur a 0.' });
    required(path.qte, { message: 'La quantite est obligatoire.' });
    min(path.qte, 0, { message: 'La quantite ne peut pas etre negative.' });
    required(path.datePeremption, { message: 'La date est obligatoire.' });
  });

  readonly isEditMode = computed(() => this.product() !== null);

  readonly isInvalid = computed(
    () =>
      this.productForm.libelle().invalid() ||
      this.productForm.prix().invalid() ||
      this.productForm.qte().invalid() ||
      this.productForm.datePeremption().invalid(),
  );

  constructor() {
    effect(() => {
      const product = this.product();

      this.model.set(
        product
          ? {
              libelle: product.libelle,
              prix: product.prix,
              qte: product.qte,
              datePeremption: product.datePeremption,
              categoryId: product.categoryId,
            }
          : emptyProductForm(),
      );

      this.imagePreview.set(product?.image ?? null);
    });
  }

  onCategoryChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const value = select.value ? Number(select.value) : null;
    this.model.update((current) => ({ ...current, categoryId: value }));
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => this.imagePreview.set(reader.result as string);
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.imagePreview.set(null);
  }

  submit(event: SubmitEvent): void {
    event.preventDefault();

    if (this.isInvalid()) {
      return;
    }

    const product = this.product();
    const value: CreateProductDto = {
      ...this.model(),
      prix: Number(this.model().prix),
      qte: Number(this.model().qte),
      image: this.imagePreview(),
    };

    this.saved.emit(product ? { ...product, ...value } : value);
    this.model.set(emptyProductForm());
    this.imagePreview.set(null);
  }
}
