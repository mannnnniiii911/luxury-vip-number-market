import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { getMergedInventory, getStoreSnapshot } from '@/lib/server-store';
import { PRICE_RANGE_OPTIONS, matchesPriceRange } from '@/lib/price-ranges';

export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const inventory = getMergedInventory();
  const store = getStoreSnapshot();

  const availableCount = inventory.filter((i) => i.status === 'Available').length;
  const reservedCount = inventory.filter((i) => i.status === 'Reserved').length;
  const soldCount = inventory.filter((i) => i.status === 'Sold').length;

  // Confirmed revenue strictly from verified payments
  const confirmedOrders = store.orders.filter((o) => o.paymentVerified);
  const confirmedRevenue = confirmedOrders.reduce((sum, o) => sum + (Number(o.price) || 0), 0);
  const pendingEnquiries = store.enquiries.filter((e) => e.status === 'New' || e.status === 'Contacted').length;

  // Popular price ranges across inventory
  const priceDistribution = PRICE_RANGE_OPTIONS.filter((r) => r.value !== 'all').map((r) => ({
    label: r.label,
    count: inventory.filter((i) => matchesPriceRange(i.price, r.value)).length,
  }));

  // Most viewed numbers (genuine view counts)
  const mostViewed = Object.entries(store.views)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([idStr, views]) => {
      const item = inventory.find((i) => i.id === Number(idStr));
      return { id: Number(idStr), number: item?.number || `#${idStr}`, views };
    });

  // Conversion rate (only if enquiries > 0)
  const conversionRate =
    store.enquiries.length > 0
      ? Number(((confirmedOrders.length / store.enquiries.length) * 100).toFixed(1))
      : null;

  return NextResponse.json({
    metrics: {
      totalInventory: inventory.length,
      availableCount,
      reservedCount,
      soldCount,
      totalOrders: store.orders.length,
      pendingEnquiries,
      totalEnquiries: store.enquiries.length,
      confirmedRevenue,
      activeAlerts: store.alerts.filter((a) => a.active).length,
      conversionRate,
    },
    analytics: {
      priceDistribution,
      mostViewed,
    },
    auditLogs: store.auditLogs.slice(0, 25),
  });
}
