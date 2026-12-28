import validate from '../../catalog/vendor-template/validate.mjs';
export interface Product {
  id: string;
  category: 'kit' | 'hub' | 'device' | 'extra';
  product: string;
  contents: string;
  price: number | null;
  stock: number;
  availability: 'stock' | 'custom' | 'preorder' | 'unknown';
  method: 'Inquiry' | 'Shopify' | 'Stripe' | 'Store' | 'Etsy';
  url: string;
}
export interface Catalog {
  version: 1;
  vendor: string;
  country: string;
  shipsTo: string[];
  paused: boolean;
  products: Product[];
}
export interface Snapshot {
  data?: Catalog;
  good?: number;
  failed: boolean;
}
export function parseCatalog(value: unknown): Catalog {
  return validate(value) as Catalog;
}
export function offers(snapshot: Snapshot, now: number) {
  const { data, good } = snapshot;
  if (!data || good === undefined || now - good >= 86400000) return [];
  return data.products.map((p) => {
    const { status, limit } = availability(p, data.paused, now - good);
    return {
      ...p,
      key: JSON.stringify([data.vendor, p.id]),
      seller: data.vendor,
      origin: data.country,
      shipsTo: data.shipsTo,
      status,
      limit,
    };
  });
}

function availability(p: Product, paused: boolean, age: number) {
  if (age >= 30 * 60_000) return { status: 'Outdated', limit: 0 };
  if (paused) return { status: 'Paused', limit: 0 };
  switch (p.availability) {
    case 'unknown':
      return { status: 'Check availability', limit: 0 };
    case 'custom':
      return { status: 'Made to order', limit: 1 };
    case 'preorder':
      return { status: 'Preorder', limit: 1 };
    case 'stock':
      if (!p.stock) return { status: 'Sold out', limit: 0 };
      return { status: p.stock <= 3 ? p.stock + ' left' : 'In stock', limit: p.stock };
  }
}
