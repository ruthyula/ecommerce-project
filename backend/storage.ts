// C:\Users\user\react-course\backend\storage.ts
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { type CartItem, type Order } from './types/ecommerce';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

export interface StoreData {
  cart: CartItem[];
  orders: Order[];
}

const DEFAULT_STORE: StoreData = {
  cart: [
    { productId: 'eco-prod-001', quantity: 2, deliveryOptionId: '1' },
    { productId: 'eco-prod-002', quantity: 1, deliveryOptionId: '2' },
  ],
  orders: [],
};

export async function loadStore(): Promise<StoreData> {
  try {
    const raw = await fs.readFile(STORE_FILE, 'utf-8');
    return JSON.parse(raw) as StoreData;
  } catch {
    // File doesn't exist yet—create `data/store.json` with default items
    await saveStore(DEFAULT_STORE);
    return structuredClone(DEFAULT_STORE);
  }
}

export async function saveStore(data: StoreData): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(STORE_FILE, JSON.stringify(data, null, 2), 'utf-8');
}
