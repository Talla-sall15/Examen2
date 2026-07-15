import {
  HttpErrorResponse,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { delay, of, throwError } from 'rxjs';

import { CreateProductDto, Product } from '../models/product';
import { Category, CreateCategoryDto } from '../models/category';
import { CreateUserDto, User } from '../models/user';
import { CreateSaleDto, Sale } from '../models/sale';
import { CreateSupplyDto, Supply } from '../models/supply';

const DELAY_MS = 250;

// ---------------------------------------------------------------------------
// Stockage generique (chaque ressource a sa propre cle LocalStorage)
// ---------------------------------------------------------------------------

function readCollection<T>(key: string, seed: T[]): T[] {
  const raw = localStorage.getItem(key);

  if (!raw) {
    localStorage.setItem(key, JSON.stringify(seed));
    return seed;
  }

  return JSON.parse(raw) as T[];
}

function writeCollection<T>(key: string, items: T[]): void {
  localStorage.setItem(key, JSON.stringify(items));
}

function nextId(items: Array<{ id: number }>): number {
  return items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1;
}

function ok<T>(body: T, status = 200) {
  return of(new HttpResponse<T>({ status, body })).pipe(delay(DELAY_MS));
}

function fail(status: number, statusText: string, message: string) {
  return throwError(
    () => new HttpErrorResponse({ status, statusText, error: { message } }),
  ).pipe(delay(DELAY_MS));
}

// ---------------------------------------------------------------------------
// Donnees initiales
// ---------------------------------------------------------------------------

const CATEGORIES_KEY = 'stock-categories';
const PRODUCTS_KEY = 'stock-products';
const USERS_KEY = 'stock-users';
const SALES_KEY = 'stock-ventes';
const SUPPLIES_KEY = 'stock-approvisionnements';

const initialCategories: Category[] = [
  { id: 1, libelle: 'Epicerie', description: 'Produits secs et epicerie generale' },
  { id: 2, libelle: 'Confiserie', description: 'Chocolats, bonbons et sucreries' },
];

const initialProducts: Product[] = [
  {
    id: 1,
    libelle: 'Cafe moulu',
    prix: 3500,
    qte: 12,
    datePeremption: '2026-12-31',
    categoryId: 1,
    image: null,
  },
  {
    id: 2,
    libelle: 'Chocolat noir',
    prix: 1800,
    qte: 20,
    datePeremption: '2026-09-15',
    categoryId: 2,
    image: null,
  },
];

const initialUsers: User[] = [
  { id: 1, nom: 'Administrateur', email: 'admin@stock.com', password: 'admin123', role: 'admin' },
  { id: 2, nom: 'Fatou Vendeuse', email: 'vendeur@stock.com', password: 'vendeur123', role: 'vendeur' },
  { id: 3, nom: 'Moussa Gestionnaire', email: 'gestion@stock.com', password: 'gestion123', role: 'gestionnaire' },
];

const initialSales: Sale[] = [];
const initialSupplies: Supply[] = [];

// ---------------------------------------------------------------------------
// Handlers par ressource
// ---------------------------------------------------------------------------

function handleProducts(req: HttpRequest<unknown>, id: number | null) {
  const products = readCollection<Product>(PRODUCTS_KEY, initialProducts);

  if (req.method === 'GET' && id === null) {
    const categoryId = req.params.get('categoryId');
    const filtered = categoryId
      ? products.filter((product) => product.categoryId === Number(categoryId))
      : products;
    return ok(filtered);
  }

  if (req.method === 'GET' && id !== null) {
    const product = products.find((item) => item.id === id);
    return product ? ok(product) : fail(404, 'Not Found', 'Produit introuvable');
  }

  if (req.method === 'POST') {
    const payload = req.body as CreateProductDto;
    const product: Product = {
      id: nextId(products),
      libelle: payload.libelle.trim(),
      prix: Number(payload.prix),
      qte: Number(payload.qte),
      datePeremption: payload.datePeremption,
      categoryId: payload.categoryId ?? null,
      image: payload.image ?? null,
    };

    writeCollection(PRODUCTS_KEY, [...products, product]);
    return ok(product, 201);
  }

  if (req.method === 'PUT' && id !== null) {
    const index = products.findIndex((item) => item.id === id);
    if (index === -1) {
      return fail(404, 'Not Found', 'Produit introuvable');
    }

    const payload = req.body as Product;
    const updated: Product = {
      ...products[index],
      libelle: payload.libelle.trim(),
      prix: Number(payload.prix),
      qte: Number(payload.qte),
      datePeremption: payload.datePeremption,
      categoryId: payload.categoryId ?? null,
      image: payload.image ?? products[index].image,
    };

    const next = [...products];
    next[index] = updated;
    writeCollection(PRODUCTS_KEY, next);
    return ok(updated);
  }

  if (req.method === 'DELETE' && id !== null) {
    writeCollection(PRODUCTS_KEY, products.filter((item) => item.id !== id));
    return ok({ success: true });
  }

  return fail(400, 'Bad Request', 'Requete produit non supportee');
}

function handleCategories(req: HttpRequest<unknown>, id: number | null) {
  const categories = readCollection<Category>(CATEGORIES_KEY, initialCategories);

  if (req.method === 'GET' && id === null) {
    return ok(categories);
  }

  if (req.method === 'GET' && id !== null) {
    const category = categories.find((item) => item.id === id);
    return category ? ok(category) : fail(404, 'Not Found', 'Categorie introuvable');
  }

  if (req.method === 'POST') {
    const payload = req.body as CreateCategoryDto;
    const category: Category = {
      id: nextId(categories),
      libelle: payload.libelle.trim(),
      description: payload.description?.trim() ?? '',
    };

    writeCollection(CATEGORIES_KEY, [...categories, category]);
    return ok(category, 201);
  }

  if (req.method === 'PUT' && id !== null) {
    const index = categories.findIndex((item) => item.id === id);
    if (index === -1) {
      return fail(404, 'Not Found', 'Categorie introuvable');
    }

    const payload = req.body as Category;
    const updated: Category = {
      ...categories[index],
      libelle: payload.libelle.trim(),
      description: payload.description?.trim() ?? '',
    };

    const next = [...categories];
    next[index] = updated;
    writeCollection(CATEGORIES_KEY, next);
    return ok(updated);
  }

  if (req.method === 'DELETE' && id !== null) {
    const products = readCollection<Product>(PRODUCTS_KEY, initialProducts);
    const inUse = products.some((product) => product.categoryId === id);
    if (inUse) {
      return fail(409, 'Conflict', 'Categorie utilisee par au moins un produit');
    }

    writeCollection(CATEGORIES_KEY, categories.filter((item) => item.id !== id));
    return ok({ success: true });
  }

  return fail(400, 'Bad Request', 'Requete categorie non supportee');
}

function handleUsers(req: HttpRequest<unknown>, id: number | null) {
  const users = readCollection<User>(USERS_KEY, initialUsers);

  if (req.method === 'GET' && id === null) {
    return ok(users.map(({ password, ...rest }) => rest));
  }

  if (req.method === 'GET' && id !== null) {
    const user = users.find((item) => item.id === id);
    if (!user) {
      return fail(404, 'Not Found', 'Utilisateur introuvable');
    }
    const { password, ...rest } = user;
    return ok(rest);
  }

  if (req.method === 'POST') {
    const payload = req.body as CreateUserDto;

    if (users.some((item) => item.email.toLowerCase() === payload.email.toLowerCase())) {
      return fail(409, 'Conflict', 'Un utilisateur utilise deja cet email');
    }

    const user: User = {
      id: nextId(users),
      nom: payload.nom.trim(),
      email: payload.email.trim().toLowerCase(),
      password: payload.password,
      role: payload.role,
    };

    writeCollection(USERS_KEY, [...users, user]);
    const { password, ...rest } = user;
    return ok(rest, 201);
  }

  if (req.method === 'PUT' && id !== null) {
    const index = users.findIndex((item) => item.id === id);
    if (index === -1) {
      return fail(404, 'Not Found', 'Utilisateur introuvable');
    }

    const payload = req.body as Partial<User>;
    const updated: User = {
      ...users[index],
      nom: payload.nom?.trim() ?? users[index].nom,
      email: payload.email?.trim().toLowerCase() ?? users[index].email,
      role: payload.role ?? users[index].role,
      password: payload.password ? payload.password : users[index].password,
    };

    const next = [...users];
    next[index] = updated;
    writeCollection(USERS_KEY, next);
    const { password, ...rest } = updated;
    return ok(rest);
  }

  if (req.method === 'DELETE' && id !== null) {
    writeCollection(USERS_KEY, users.filter((item) => item.id !== id));
    return ok({ success: true });
  }

  return fail(400, 'Bad Request', 'Requete utilisateur non supportee');
}

function handleAuthLogin(req: HttpRequest<unknown>) {
  const users = readCollection<User>(USERS_KEY, initialUsers);
  const payload = req.body as { email: string; password: string };

  const user = users.find(
    (item) => item.email.toLowerCase() === (payload.email ?? '').trim().toLowerCase(),
  );

  // Comparaison simple pour la demo (pas de hash) : suffisant pour un fake backend en LocalStorage
  if (!user || user.password !== payload.password) {
    return fail(401, 'Unauthorized', 'Email ou mot de passe incorrect');
  }

  const { password, ...publicUser } = user;
  return ok(publicUser);
}

function handleSales(req: HttpRequest<unknown>, id: number | null) {
  const sales = readCollection<Sale>(SALES_KEY, initialSales);

  if (req.method === 'GET' && id === null) {
    return ok(sales);
  }

  if (req.method === 'POST') {
    const payload = req.body as CreateSaleDto;
    const products = readCollection<Product>(PRODUCTS_KEY, initialProducts);

    // On verifie le stock disponible AVANT de creer la vente, pour ne jamais passer en negatif
    for (const line of payload.items) {
      const product = products.find((item) => item.id === line.productId);
      if (!product) {
        return fail(404, 'Not Found', `Produit ${line.productId} introuvable`);
      }
      if (product.qte < line.quantite) {
        return fail(409, 'Conflict', `Stock insuffisant pour ${product.libelle}`);
      }
    }

    const items = payload.items.map((line) => {
      const product = products.find((item) => item.id === line.productId)!;
      return {
        productId: product.id,
        libelle: product.libelle,
        quantite: line.quantite,
        prixUnitaire: product.prix,
      };
    });

    const updatedProducts = products.map((product) => {
      const line = payload.items.find((item) => item.productId === product.id);
      return line ? { ...product, qte: product.qte - line.quantite } : product;
    });
    writeCollection(PRODUCTS_KEY, updatedProducts);

    const sale: Sale = {
      id: nextId(sales),
      date: new Date().toISOString(),
      items,
      total: items.reduce((sum, item) => sum + item.quantite * item.prixUnitaire, 0),
      userId: payload.userId,
      userNom: payload.userNom,
    };

    writeCollection(SALES_KEY, [...sales, sale]);
    return ok(sale, 201);
  }

  if (req.method === 'DELETE' && id !== null) {
    writeCollection(SALES_KEY, sales.filter((item) => item.id !== id));
    return ok({ success: true });
  }

  return fail(400, 'Bad Request', 'Requete vente non supportee');
}

function handleSupplies(req: HttpRequest<unknown>, id: number | null) {
  const supplies = readCollection<Supply>(SUPPLIES_KEY, initialSupplies);

  if (req.method === 'GET' && id === null) {
    return ok(supplies);
  }

  if (req.method === 'POST') {
    const payload = req.body as CreateSupplyDto;
    const products = readCollection<Product>(PRODUCTS_KEY, initialProducts);
    const product = products.find((item) => item.id === payload.productId);

    if (!product) {
      return fail(404, 'Not Found', 'Produit introuvable');
    }

    const updatedProducts = products.map((item) =>
      item.id === product.id ? { ...item, qte: item.qte + Number(payload.quantite) } : item,
    );
    writeCollection(PRODUCTS_KEY, updatedProducts);

    const supply: Supply = {
      id: nextId(supplies),
      date: new Date().toISOString(),
      productId: product.id,
      libelle: product.libelle,
      quantite: Number(payload.quantite),
      prixAchat: Number(payload.prixAchat),
      fournisseur: payload.fournisseur.trim(),
      userId: payload.userId,
      userNom: payload.userNom,
    };

    writeCollection(SUPPLIES_KEY, [...supplies, supply]);
    return ok(supply, 201);
  }

  if (req.method === 'DELETE' && id !== null) {
    writeCollection(SUPPLIES_KEY, supplies.filter((item) => item.id !== id));
    return ok({ success: true });
  }

  return fail(400, 'Bad Request', 'Requete approvisionnement non supportee');
}

// ---------------------------------------------------------------------------
// Intercepteur principal : dispatch par prefixe d'URL
// ---------------------------------------------------------------------------

export const fakeBackendInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
) => {
  const url = new URL(req.url, window.location.origin);

  if (!url.pathname.startsWith('/api/')) {
    return next(req);
  }

  const segments = url.pathname.split('/').filter(Boolean); // ['api', 'resource', 'id'?]
  const resource = segments[1];
  const id = segments.length === 3 && segments[2] !== 'login' ? Number(segments[2]) : null;

  switch (resource) {
    case 'products':
      return handleProducts(req, id);
    case 'categories':
      return handleCategories(req, id);
    case 'users':
      return handleUsers(req, id);
    case 'auth':
      if (segments[2] === 'login' && req.method === 'POST') {
        return handleAuthLogin(req);
      }
      return fail(404, 'Not Found', 'Route auth inconnue');
    case 'ventes':
      return handleSales(req, id);
    case 'approvisionnements':
      return handleSupplies(req, id);
    default:
      return fail(404, 'Not Found', 'Ressource inconnue');
  }
};
