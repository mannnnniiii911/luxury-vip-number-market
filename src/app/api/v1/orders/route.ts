import { NextRequest, NextResponse } from 'next/server';
import { createOrderAtomic, getPublicOrderByRef } from '@/lib/server-store';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const ref = searchParams.get('ref');
  if (!ref || ref.trim().length < 4) {
    return NextResponse.json({ error: 'Valid order reference is required.' }, { status: 400 });
  }

  const order = getPublicOrderByRef(ref);
  if (!order) {
    return NextResponse.json({ error: 'Order reference not found.' }, { status: 404 });
  }

  return NextResponse.json({ order });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const numberId = Number(body.numberId);
    const carrier = String(body.carrier || '').trim();
    const customerName = String(body.customerName || '').trim();
    const customerPhone = String(body.customerPhone || '').trim();
    const customerEmail = body.customerEmail ? String(body.customerEmail).trim() : undefined;
    const upiReference = body.upiReference ? String(body.upiReference).trim() : undefined;

    if (!Number.isFinite(numberId) || numberId <= 0) {
      return NextResponse.json({ error: 'Valid numberId is required.' }, { status: 400 });
    }
    if (!carrier) {
      return NextResponse.json({ error: 'Target carrier is required.' }, { status: 400 });
    }
    if (!customerName || customerPhone.replace(/\D/g, '').length < 10) {
      return NextResponse.json(
        { error: 'Valid customer name and 10-digit phone number are required.' },
        { status: 400 }
      );
    }

    const result = createOrderAtomic({
      numberId,
      carrier,
      customerName,
      customerPhone,
      customerEmail,
      upiReference,
    });

    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({ success: true, order: result.order }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid order payload.' }, { status: 400 });
  }
}
