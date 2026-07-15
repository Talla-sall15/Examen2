// Modele de donnees Vente : une vente contient plusieurs lignes de produits vendus

export interface SaleItem {
  productId: number;
  libelle: string;
  quantite: number;
  prixUnitaire: number;
}

export interface Sale {
  id: number;
  date: string;
  items: SaleItem[];
  total: number;
  userId: number;
  userNom: string;
}

export interface CreateSaleItemDto {
  productId: number;
  quantite: number;
}

export interface CreateSaleDto {
  items: CreateSaleItemDto[];
  userId: number;
  userNom: string;
}
