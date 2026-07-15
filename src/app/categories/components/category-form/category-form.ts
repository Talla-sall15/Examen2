// Formulaire Categorie : ajout/modification avec Signal Forms

import { Component, computed, effect, input, output, signal } from '@angular/core';
import { FormField, form, maxLength, required } from '@angular/forms/signals';
import { Category, CreateCategoryDto } from '../../../core/models/category';

const emptyCategoryForm = (): CreateCategoryDto => ({ libelle: '', description: '' });

@Component({
  selector: 'app-category-form',
  imports: [FormField],
  templateUrl: './category-form.html',
  styleUrl: './category-form.css',
})
export class CategoryForm {
  readonly category = input<Category | null>(null);
  readonly saved = output<CreateCategoryDto | Category>();

  readonly model = signal<CreateCategoryDto>(emptyCategoryForm());

  readonly categoryForm = form(this.model, (path) => {
    required(path.libelle, { message: 'Le libelle est obligatoire.' });
    maxLength(path.libelle, 60, { message: 'Maximum 60 caracteres.' });
  });

  readonly isEditMode = computed(() => this.category() !== null);

  readonly isInvalid = computed(() => this.categoryForm.libelle().invalid());

  constructor() {
    effect(() => {
      const category = this.category();
      this.model.set(
        category
          ? { libelle: category.libelle, description: category.description }
          : emptyCategoryForm(),
      );
    });
  }

  submit(event: SubmitEvent): void {
    event.preventDefault();
    if (this.isInvalid()) {
      return;
    }

    const category = this.category();
    const value = this.model();

    this.saved.emit(category ? { ...category, ...value } : value);
    this.model.set(emptyCategoryForm());
  }
}
