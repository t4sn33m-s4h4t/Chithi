// Order + language storage.
// ─────────────────────────────────────────────────────────────
// STANDALONE VERSION (default): orders and language settings are
// kept in the browser with localStorage, through the OrderStore
// interface below. No database or server is needed — the app works
// on Vercel as a static Next.js site and on GitHub Pages (see
// README, "Deploy").
//
// SWAPPING IN POSTGRES LATER:
// 1. Set DATABASE_URL in .env.local / Vercel env vars.
// 2. Create the tables in db/schema.sql (orders, languages).
// 3. Replace LocalStorageOrderStore with PostgresOrderStore
//    (see the stub at the bottom of this file) in getOrderStore(),
//    and move the calls behind Next.js API routes in
//    src/app/api/orders/route.ts.
// The Order type and the rest of the app do not change — only the
// storage adapter does.
// ─────────────────────────────────────────────────────────────

import { DEFAULT_LANGUAGES, LanguageOption, OrderStatus } from './data';

export type Order = {
  trackingCode: string;
  createdAt: string;
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  recipientName: string;
  recipientAddress: string;
  recipientDistrict: string;
  service: 'written' | 'pickup';
  templateId: string;
  languageId: string;
  designId: string;
  letterText: string;
  total: number;
  paymentMethod: string;
  status: OrderStatus;
  statusHistory: { status: OrderStatus; at: string }[];
};

export interface OrderStore {
  listOrders(): Order[];
  getOrder(code: string): Order | undefined;
  saveOrder(order: Order): void;
  updateStatus(code: string, status: OrderStatus): void;
  listLanguages(): LanguageOption[];
  saveLanguages(langs: LanguageOption[]): void;
}

const ORDERS_KEY = 'chithi-orders-v1';
const LANGS_KEY = 'chithi-languages-v1';

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

// In-memory fallback for server-side rendering (Next.js pre-renders
// pages on the server, where localStorage does not exist).
const memoryOrders: Order[] = [];
let memoryLanguages: LanguageOption[] = [...DEFAULT_LANGUAGES];

class LocalStorageOrderStore implements OrderStore {
  listOrders(): Order[] {
    if (!isBrowser()) return [...memoryOrders];
    try {
      return JSON.parse(localStorage.getItem(ORDERS_KEY) ?? '[]') as Order[];
    } catch {
      return [];
    }
  }
  getOrder(code: string): Order | undefined {
    return this.listOrders().find((o) => o.trackingCode.toUpperCase() === code.toUpperCase());
  }
  saveOrder(order: Order): void {
    if (!isBrowser()) {
      memoryOrders.unshift(order);
      return;
    }
    const orders = this.listOrders();
    orders.unshift(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }
  updateStatus(code: string, status: OrderStatus): void {
    const orders = this.listOrders();
    const order = orders.find((o) => o.trackingCode === code);
    if (!order) return;
    order.status = status;
    order.statusHistory.push({ status, at: new Date().toISOString() });
    if (isBrowser()) localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }
  listLanguages(): LanguageOption[] {
    if (!isBrowser()) return [...memoryLanguages];
    try {
      const raw = localStorage.getItem(LANGS_KEY);
      if (!raw) return [...DEFAULT_LANGUAGES];
      return JSON.parse(raw) as LanguageOption[];
    } catch {
      return [...DEFAULT_LANGUAGES];
    }
  }
  saveLanguages(langs: LanguageOption[]): void {
    memoryLanguages = [...langs];
    if (isBrowser()) localStorage.setItem(LANGS_KEY, JSON.stringify(langs));
  }
}

export function getOrderStore(): OrderStore {
  return new LocalStorageOrderStore();
}

/* ── Postgres swap (future, not used in the standalone build) ──
 *
 * import { Pool } from 'pg';
 * const pool = new Pool({ connectionString: process.env.DATABASE_URL });
 *
 * class PostgresOrderStore implements OrderStore {
 *   async listOrders(): Promise<Order[]> {
 *     const { rows } = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
 *     return rows.map(rowToOrder);
 *   }
 *   // ... implement getOrder / saveOrder / updateStatus /
 *   // listLanguages / saveLanguages with SQL against db/schema.sql
 * }
 *
 * NOTE: switching to this makes the store async — update the pages
 * to await it, or (recommended) put it behind API routes in
 * src/app/api/orders/route.ts and keep the pages calling fetch().
 */
