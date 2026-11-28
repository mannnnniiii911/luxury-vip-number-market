import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import {
  adminBulkUpdatePrices,
  adminDeleteNumber,
  adminUpsertNumber,
  getMergedInventory,
} from '@/lib/server-store';

export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') || '').trim().toLowerCase();
  const status = searchParams.get('status') || 'All';
  const limit = Math.min(200, parseInt(searchParams.get('limit') || '50', 10));

  let items = getMergedInventory();
  if (status !== 'All') {
    items = items.filter((i) => i.status === status);
  }
  if (q) {
    items = items.filter(
      (i) =>
        i.number.toLowerCase().includes(q) ||
        i.rawNumber.includes(q) ||
        (i.badge && i.badge.toLowerCase().includes(q))
    );
  }

  return NextResponse.json({ total: items.length, items: items.slice(0, limit) });
}

export async function POST(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();

    // Bulk price update
    if (body.action === 'bulkPrice' && Array.isArray(body.ids)) {
      const updated = adminBulkUpdatePrices(
        body.ids.map(Number),
        Number(body.value),
        Boolean(body.isPercentage),
        auth.username || 'admin'
      );
      return NextResponse.json({ success: true, updated });
    }

    if (!body.number || !body.price) {
      return NextResponse.json({ error: 'Number and price are required.' }, { status: 400 });
    }

    const item = adminUpsertNumber(body, auth.username || 'admin');
    return NextResponse.json({ success: true, item }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid inventory payload.' }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    if (!body.id) {
      return NextResponse.json({ error: 'Item id is required.' }, { status: 400 });
    }
    const item = adminUpsertNumber(body, auth.username || 'admin');
    return NextResponse.json({ success: true, item });
  } catch {
    return NextResponse.json({ error: 'Invalid update payload.' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get('id'));
  if (!Number.isFinite(id) || id <= 0) {
    return NextResponse.json({ error: 'Valid id is required.' }, { status: 400 });
  }

  const deleted = adminDeleteNumber(id, auth.username || 'admin');
  if (!deleted) {
    return NextResponse.json(
      { error: 'Cannot delete a number linked to existing orders. Mark it Sold instead.' },
      { status: 409 }
    );
  }
  return NextResponse.json({ success: true });
}
