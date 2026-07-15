// Composant de presentation : affiche le tableau des categories

import { Component, input, output } from '@angular/core';
import { Category } from '../../../core/models/category';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.html',
  styleUrl: './category-list.css',
})
export class CategoryList {
  readonly categories = input.required<Category[]>();
  readonly loading = input(false);

  readonly edit = output<Category>();
  readonly remove = output<number>();
}
