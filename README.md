# Gestion de stock

Application Angular 21 **backendless** de gestion de produits, categories, ventes et approvisionnement.

Aucun serveur reel n'est necessaire : un intercepteur HTTP simule une API REST complete (`/api/...`) et persiste toutes les donnees dans le LocalStorage du navigateur.

## Fonctionnalites

- **Authentification** (login avec email/mot de passe, session persistee, 3 roles : admin, gestionnaire, vendeur)
- **Produits** : CRUD complet, image produit (upload), relation Produit/Categorie
- **Categories** : CRUD, recherche de produits par categorie
- **Ventes** : panier multi-produits, decrement automatique du stock, historique des ventes
- **Approvisionnement** : reception de stock, incrementation automatique de la quantite, historique
- **Utilisateurs** : gestion des comptes et des roles (reserve aux admins)

## Comptes de demonstration

| Role          | Email                | Mot de passe |
|---------------|-----------------------|--------------|
| Admin         | admin@stock.com     | admin123     |
| Gestionnaire  | gestion@stock.com   | gestion123   |
| Vendeur       | vendeur@stock.com   | vendeur123   |

## Installation

```bash
npm install
ng serve
```

Ouvrir `http://localhost:4200`.

## Architecture

```text
src/app
 ├── core            # modeles, intercepteur fake-backend, guards, layout (nav)
 ├── auth            # login + service de session
 ├── categories       # CRUD categories
 ├── products         # CRUD produits (image, categorie, recherche)
 ├── sales            # module Ventes
 ├── supplies         # module Approvisionnement
 └── users            # gestion des utilisateurs (admin)
```

## Flux backendless

```text
Component -> Store (signals) -> Service -> HttpClient -> Interceptor -> LocalStorage
```

Le jour ou un vrai backend existe : il suffit de retirer l'intercepteur fake-backend et de pointer les services vers la vraie API.

## Reinitialiser les donnees

Dans la console du navigateur :

```js
localStorage.clear();
location.reload();
```
