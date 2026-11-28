import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import numbersData from '../../public/data/numbers.json';
import { VipNumber } from '@luxury-vip/shared-types';
import {
  AuditLogEntry,
  EnquiryRecord,
  EnquiryStatus,
  InventoryAvailability,
  OrderRecord,
  OrderStage,
  PriceDropAlert,
} from '@/types/marketplace';
import { normalizePrice } from './price-ranges';

const STORE_FILE = process.env.STORE_FILE_PATH || '/tmp/vip-marketplace-store.json';
const RESERVATION_TTL_MS = 30 * 60 * 1000; // 30 minutes reservation window

export interface InventoryOverride {
  status?: InventoryAvailability;
  reservedUntil?: number | null;
  price?: number;
  originalPrice?: number;
  badge?: string;
  categories?: string[];
  title?: string;
  deleted?: boolean;
}

export interface StoreState {
  overrides: Record<number, InventoryOverride>;
  customItems: VipNumber[];
  orders: OrderRecord[];
  enquiries: EnquiryRecord[];
  alerts: PriceDropAlert[];
  auditLogs: AuditLogEntry[];
  views: Record<number, number>;
}

const baseInventory: VipNumber[] = (numbersData as VipNumber[]).map((item) => ({
  ...item,
  price: normalizePrice(item.price) ?? 0,
  status: item.status === 'Sold' ? 'Sold' : item.status === 'Reserved' ? 'Reserved' : 'Available',
}));

function getEmptyStore(): StoreState {
  return {
    overrides: {},
    customItems: [],
    orders: [],
    enquiries: [],
    alerts: [],
    auditLogs: [],
    views: {},
  };
}

let memoryStore: StoreState | null = null;

function loadStore(): StoreState {
  if (memoryStore) return memoryStore;
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<StoreState>;
      memoryStore = {
        ...getEmptyStore(),
        ...parsed,
      };
      return memoryStore;
    }
  } catch (err) {
    console.warn('Store read warning, initializing fresh store:', err);
  }
  memoryStore = getEmptyStore();
  return memoryStore;
}

function saveStore(store: StoreState): void {
  memoryStore = store;
  try {
    const dir = path.dirname(STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(STORE_FILE, JSON.stringify(store), 'utf8');
  } catch (err) {
    console.warn('Store write warning (read-only fs?):', err);
  }
}

export function normalizeAvailability(status?: string): InventoryAvailability {
  if (status === 'Sold') return 'Sold';
  if (status === 'Reserved') return 'Reserved';
  return 'Available';
}

export function getMergedInventory(): VipNumber[] {
  const store = loadStore();
  const now = Date.now();
  let mutated = false;

  const mapItem = (item: VipNumber): VipNumber | null => {
    const ov = store.overrides[item.id];
    if (ov?.deleted) return null;

    let status = normalizeAvailability(ov?.status ?? item.status);
    let reservedUntil = ov?.reservedUntil ?? null;

    // Release expired reservations automatically
    if (status === 'Reserved' && reservedUntil && now > reservedUntil) {
      status = 'Available';
      if (ov) {
        ov.status = 'Available';
        ov.reservedUntil = null;
        mutated = true;
      }
    }

    return {
      ...item,
      price: ov?.price ?? item.price,
      originalPrice: ov?.originalPrice ?? item.originalPrice,
      badge: ov?.badge ?? item.badge,
      categories: ov?.categories ?? item.categories,
      title: ov?.title ?? item.title,
      status,
    };
  };

  const merged: VipNumber[] = [];
  for (const item of baseInventory) {
    const m = mapItem(item);
    if (m) merged.push(m);
  }
  for (const item of store.customItems) {
    const m = mapItem(item);
    if (m) merged.push(m);
  }

  if (mutated) saveStore(store);
  return merged;
}

export function appendAuditLog(action: string, actor: string, target: string, details: string): void {
  const store = loadStore();
  store.auditLogs.unshift({
    id: `AUD-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    action,
    actor,
    target,
    details,
    timestamp: new Date().toISOString(),
  });
  if (store.auditLogs.length > 500) {
    store.auditLogs = store.auditLogs.slice(0, 500);
  }
  saveStore(store);
}

export function recordNumberView(numberId: number): void {
  const store = loadStore();
  store.views[numberId] = (store.views[numberId] || 0) + 1;
  saveStore(store);
}

// ── Orders & Atomic Reservation ─────────────────────────────────────
export function createOrderAtomic(input: {
  numberId: number;
  carrier: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  upiReference?: string;
}): { ok: true; order: OrderRecord } | { ok: false; status: number; error: string } {
  const store = loadStore();
  const inventory = getMergedInventory();
  const item = inventory.find((n) => n.id === input.numberId);

  if (!item) {
    return { ok: false, status: 404, error: 'VIP number not found in inventory.' };
  }

  const currentStatus = normalizeAvailability(item.status);
  if (currentStatus !== 'Available') {
    return {
      ok: false,
      status: 409,
      error: `This number is currently ${currentStatus} and cannot be reserved.`,
    };
  }

  // Atomically reserve the number
  const nowIso = new Date().toISOString();
  store.overrides[item.id] = {
    ...(store.overrides[item.id] || {}),
    status: 'Reserved',
    reservedUntil: Date.now() + RESERVATION_TTL_MS,
  };

  const initialStage: OrderStage = input.upiReference?.trim()
    ? 'Payment verification pending'
    : 'Order received';

  const order: OrderRecord = {
    ref: `VIP-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    numberId: item.id,
    number: item.number,
    price: item.price,
    carrier: input.carrier,
    customerName: input.customerName.trim(),
    customerPhone: input.customerPhone.trim(),
    customerEmail: input.customerEmail?.trim() || undefined,
    upiReference: input.upiReference?.trim() || undefined,
    paymentVerified: false,
    stage: initialStage,
    createdAt: nowIso,
    updatedAt: nowIso,
    history: [
      {
        stage: 'Order received',
        note: `Number ${item.number} reserved for ${input.carrier} MNP transfer.`,
        timestamp: nowIso,
      },
      ...(input.upiReference?.trim()
        ? [
            {
              stage: 'Payment verification pending' as OrderStage,
              note: `UPI reference submitted (${input.upiReference.trim()}). Awaiting manual verification.`,
              timestamp: nowIso,
            },
          ]
        : []),
    ],
  };

  store.orders.unshift(order);
  saveStore(store);

  return { ok: true, order };
}

export function getPublicOrderByRef(ref: string): Omit<OrderRecord, 'customerPhone' | 'customerEmail' | 'upiReference'> & { maskedPhone: string } | null {
  const store = loadStore();
  const cleanRef = ref.trim().toUpperCase();
  const order = store.orders.find((o) => o.ref.toUpperCase() === cleanRef);
  if (!order) return null;

  const digits = order.customerPhone.replace(/\D/g, '');
  const maskedPhone = digits.length >= 4 ? `XXXXXX${digits.slice(-4)}` : 'Verified';

  return {
    ref: order.ref,
    numberId: order.numberId,
    number: order.number,
    price: order.price,
    carrier: order.carrier,
    customerName: order.customerName.split(' ')[0] || 'Customer',
    maskedPhone,
    paymentVerified: order.paymentVerified,
    stage: order.stage,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    history: order.history,
  };
}

export function updateOrderAdmin(
  ref: string,
  updates: { stage?: OrderStage; paymentVerified?: boolean; note?: string },
  actor: string
): OrderRecord | null {
  const store = loadStore();
  const order = store.orders.find((o) => o.ref.toUpperCase() === ref.trim().toUpperCase());
  if (!order) return null;

  const nowIso = new Date().toISOString();
  if (typeof updates.paymentVerified === 'boolean') {
    order.paymentVerified = updates.paymentVerified;
  }
  if (updates.stage && updates.stage !== order.stage) {
    order.stage = updates.stage;
    if (updates.stage === 'Payment verified') {
      order.paymentVerified = true;
    }
    order.history.push({
      stage: updates.stage,
      note: updates.note?.trim() || `Status updated to ${updates.stage}.`,
      timestamp: nowIso,
    });

    // Sync inventory status with order stage
    if (updates.stage === 'Transfer completed') {
      store.overrides[order.numberId] = {
        ...(store.overrides[order.numberId] || {}),
        status: 'Sold',
        reservedUntil: null,
      };
    } else if (updates.stage === 'Payment verified' || updates.stage === 'Transfer process initiated') {
      store.overrides[order.numberId] = {
        ...(store.overrides[order.numberId] || {}),
        status: 'Reserved',
        reservedUntil: null, // Permanent reservation once paid
      };
    }
  }
  order.updatedAt = nowIso;
  saveStore(store);

  appendAuditLog(
    'ORDER_UPDATED',
    actor,
    order.ref,
    `Stage: ${order.stage}, PaymentVerified: ${order.paymentVerified}`
  );
  return order;
}

// ── Enquiries ───────────────────────────────────────────────────────
export function recordEnquiry(input: {
  number: string;
  numberTitle?: string;
  price?: number;
  name?: string;
  phone?: string;
  circle?: string;
}): EnquiryRecord {
  const store = loadStore();
  const nowIso = new Date().toISOString();
  const rec: EnquiryRecord = {
    id: `ENQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    number: input.number,
    numberTitle: input.numberTitle,
    price: input.price,
    name: input.name?.trim() || 'VIP Client',
    phone: input.phone?.trim() || 'WhatsApp Direct',
    circle: input.circle?.trim() || undefined,
    status: 'New',
    createdAt: nowIso,
    updatedAt: nowIso,
  };
  store.enquiries.unshift(rec);
  saveStore(store);
  return rec;
}

export function updateEnquiryStatusAdmin(id: string, status: EnquiryStatus, actor: string): EnquiryRecord | null {
  const store = loadStore();
  const rec = store.enquiries.find((e) => e.id === id);
  if (!rec) return null;
  rec.status = status;
  rec.updatedAt = new Date().toISOString();
  saveStore(store);
  appendAuditLog('ENQUIRY_UPDATED', actor, rec.id, `Status set to ${status}`);
  return rec;
}

// ── Price Drop Alerts ───────────────────────────────────────────────
export function subscribePriceAlert(input: {
  numberId: number;
  number: string;
  currentPrice: number;
  targetPrice: number;
  contact: string;
}): { ok: true; alertId: string; duplicate: boolean } {
  const store = loadStore();
  const cleanContact = input.contact.trim().toLowerCase();
  const existing = store.alerts.find(
    (a) => a.numberId === input.numberId && a.contact === cleanContact && a.active
  );
  if (existing) {
    return { ok: true, alertId: existing.id, duplicate: true };
  }

  const alert: PriceDropAlert = {
    id: `ALT-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    numberId: input.numberId,
    number: input.number,
    targetPrice: input.targetPrice,
    subscribedPrice: input.currentPrice,
    contact: cleanContact,
    active: true,
    triggeredCount: 0,
    createdAt: new Date().toISOString(),
  };
  store.alerts.unshift(alert);
  saveStore(store);
  return { ok: true, alertId: alert.id, duplicate: false };
}

export function unsubscribePriceAlert(alertId: string, contact?: string): boolean {
  const store = loadStore();
  const alert = store.alerts.find(
    (a) => a.id === alertId || (contact && a.contact === contact.trim().toLowerCase() && a.active)
  );
  if (!alert) return false;
  alert.active = false;
  saveStore(store);
  return true;
}

export function triggerPriceDropCheck(numberId: number, oldPrice: number, newPrice: number): number {
  if (newPrice >= oldPrice) return 0;
  const store = loadStore();
  let queued = 0;
  const nowIso = new Date().toISOString();
  for (const alert of store.alerts) {
    if (alert.active && alert.numberId === numberId && newPrice <= alert.targetPrice) {
      alert.triggeredCount += 1;
      alert.lastTriggeredAt = nowIso;
      queued++;
    }
  }
  if (queued > 0) saveStore(store);
  return queued;
}

// ── Admin Inventory Mutations ───────────────────────────────────────
export function adminUpsertNumber(
  payload: Partial<VipNumber> & { id?: number },
  actor: string
): VipNumber {
  const store = loadStore();
  const all = getMergedInventory();
  const existing = payload.id ? all.find((i) => i.id === payload.id) : undefined;

  if (existing) {
    const oldPrice = existing.price;
    const newPrice = payload.price !== undefined ? normalizePrice(payload.price) ?? oldPrice : oldPrice;
    store.overrides[existing.id] = {
      ...(store.overrides[existing.id] || {}),
      price: newPrice,
      originalPrice: payload.originalPrice !== undefined ? normalizePrice(payload.originalPrice) ?? existing.originalPrice : existing.originalPrice,
      status: payload.status ? normalizeAvailability(payload.status) : normalizeAvailability(existing.status),
      badge: payload.badge ?? existing.badge,
      categories: payload.categories ?? existing.categories,
      title: payload.title ?? existing.title,
      reservedUntil: payload.status === 'Available' ? null : store.overrides[existing.id]?.reservedUntil,
    };
    saveStore(store);
    const alertsQueued = triggerPriceDropCheck(existing.id, oldPrice, newPrice);
    appendAuditLog(
      'INVENTORY_UPDATED',
      actor,
      String(existing.id),
      `${existing.number} updated (₹${oldPrice} -> ₹${newPrice}, status: ${store.overrides[existing.id].status}, alerts queued: ${alertsQueued})`
    );
    return getMergedInventory().find((i) => i.id === existing.id)!;
  }

  // Create new number
  const maxId = all.reduce((m, i) => Math.max(m, i.id), 10000);
  const raw = (payload.number || '').replace(/\D/g, '');
  const sum = raw.split('').reduce((acc, d) => acc + Number(d), 0);
  let root = sum;
  while (root > 9) {
    root = String(root)
      .split('')
      .reduce((a, d) => a + Number(d), 0);
  }
  const price = normalizePrice(payload.price) ?? 5000;
  const newItem: VipNumber = {
    id: maxId + 1,
    title: payload.title || 'VIP Choice',
    number: payload.number || '',
    rawNumber: raw,
    sum,
    root,
    planet: 'Sun',
    status: normalizeAvailability(payload.status || 'Available'),
    price,
    originalPrice: normalizePrice(payload.originalPrice) ?? Math.round(price * 1.25),
    discount: '20% OFF',
    categories: payload.categories && payload.categories.length > 0 ? payload.categories : ['VIP'],
    badge: payload.badge || 'VIP',
    score: 95,
  };
  store.customItems.unshift(newItem);
  saveStore(store);
  appendAuditLog('INVENTORY_CREATED', actor, String(newItem.id), `Added ${newItem.number} at ₹${newItem.price}`);
  return newItem;
}

export function adminDeleteNumber(id: number, actor: string): boolean {
  const store = loadStore();
  const hasOrder = store.orders.some((o) => o.numberId === id);
  if (hasOrder) {
    // Safe delete: mark Sold/archived instead of breaking order history
    return false;
  }
  store.overrides[id] = { ...(store.overrides[id] || {}), deleted: true };
  store.customItems = store.customItems.filter((c) => c.id !== id);
  saveStore(store);
  appendAuditLog('INVENTORY_DELETED', actor, String(id), `Removed number ID ${id}`);
  return true;
}

export function adminBulkUpdatePrices(ids: number[], multiplierOrFlat: number, isPercentage: boolean, actor: string): number {
  const store = loadStore();
  const all = getMergedInventory();
  let updated = 0;
  for (const id of ids) {
    const item = all.find((i) => i.id === id);
    if (!item) continue;
    const oldPrice = item.price;
    const newPrice = isPercentage
      ? Math.max(500, Math.round(oldPrice * (1 + multiplierOrFlat / 100)))
      : Math.max(500, Math.round(multiplierOrFlat));
    store.overrides[id] = {
      ...(store.overrides[id] || {}),
      price: newPrice,
    };
    triggerPriceDropCheck(id, oldPrice, newPrice);
    updated++;
  }
  saveStore(store);
  appendAuditLog('INVENTORY_BULK_PRICE', actor, `${updated} items`, `Bulk price update (${isPercentage ? `${multiplierOrFlat}%` : `₹${multiplierOrFlat}`})`);
  return updated;
}

export function getStoreSnapshot(): StoreState {
  return loadStore();
}
