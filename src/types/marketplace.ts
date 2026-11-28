export type InventoryAvailability = 'Available' | 'Reserved' | 'Sold';

export type OrderStage =
  | 'Order received'
  | 'Payment verification pending'
  | 'Payment verified'
  | 'Transfer process initiated'
  | 'Transfer completed';

export const ORDER_STAGES: OrderStage[] = [
  'Order received',
  'Payment verification pending',
  'Payment verified',
  'Transfer process initiated',
  'Transfer completed',
];

export interface OrderHistoryEntry {
  stage: OrderStage;
  note: string;
  timestamp: string;
}

export interface OrderRecord {
  ref: string;
  numberId: number;
  number: string;
  price: number;
  carrier: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  upiReference?: string;
  paymentVerified: boolean;
  stage: OrderStage;
  createdAt: string;
  updatedAt: string;
  history: OrderHistoryEntry[];
}

export type EnquiryStatus = 'New' | 'Contacted' | 'Interested' | 'Converted' | 'Closed';

export interface EnquiryRecord {
  id: string;
  number: string;
  numberTitle?: string;
  price?: number;
  name: string;
  phone: string;
  circle?: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PriceDropAlert {
  id: string;
  numberId: number;
  number: string;
  targetPrice: number;
  subscribedPrice: number;
  contact: string; // email or phone (never exposed publicly)
  active: boolean;
  triggeredCount: number;
  lastTriggeredAt?: string;
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  actor: string;
  target: string;
  details: string;
  timestamp: string;
}

export type SearchMatchMode =
  | 'contains'
  | 'exact'
  | 'startsWith'
  | 'endsWith'
  | 'repeating'
  | 'sequential'
  | 'mirror'
  | 'double';
