// Modele de donnees Categorie : sert a regrouper/filtrer les produits

export interface Category {
  id: number;
  libelle: string;
  description: string;
}

export type CreateCategoryDto = Omit<Category, 'id'>;
