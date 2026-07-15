// Modele de donnees Approvisionnement : reception de stock pour un produit

export interface Supply {
  id: number;
  date: string;
  productId: number;
  libelle: string;
  quantite: number;
  prixAchat: number;
  fournisseur: string;
  userId: number;
  userNom: string;
}

export interface CreateSupplyDto {
  productId: number;
  quantite: number;
  prixAchat: number;
  fournisseur: string;
  userId: number;
  userNom: string;
}
