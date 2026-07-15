// Modele de donnees Produit : infos de base + lien vers une categorie + image (base64)

export interface Product {
  id: number;
  libelle: string;
  prix: number;
  qte: number;
  datePeremption: string;
  categoryId: number | null;
  image: string | null;
}

export type CreateProductDto = Omit<Product, 'id'>;
