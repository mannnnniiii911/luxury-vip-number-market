import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { getStoreSnapshot, updateOrderAdmin } from '@/lib/server-store';
import { ORDER_STAGES, OrderStage } from '@/types/marketplace';

export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const stage = searchParams.get('stage') || 'All';
  const q = (searchParams.get('q') || '').trim().toLowerCase();

  let orders = getStoreSnapshot().orders;
  if (stage !== 'All') {
    orders = orders.filter((o) => o.stage === stage);
  }
  if (q) {
    orders = orders.filter(
      (o) =>
        o.ref.toLowerCase().includes(q) ||
        o.number.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerPhone.includes(q)
    );
  }

  return NextResponse.json({ orders });
}

export async function PATCH(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const ref = String(body.ref || '').trim();
    const stage = body.stage as OrderStage | undefined;

    if (!ref) {
      return NextResponse.json({ error: 'Order ref is required.' }, { status: 400 });
    }
    if (stage && !ORDER_STAGES.includes(stage)) {
      return NextResponse.json({ error: 'Invalid order stage.' }, { status: 400 });
    }

    const updated = updateOrderAdmin(
      ref,
      {
        stage,
        paymentVerified: typeof body.paymentVerified === 'boolean' ? body.paymentVerified : undefined,
        note: body.note,
      },
      auth.username || 'admin'
    );

    if (!updated) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true, order: updated });
  } catch {
    return NextResponse.json({ error: 'Invalid order update payload.' }, { status: 400 });
  }
}
