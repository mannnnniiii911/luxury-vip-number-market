import { NextRequest, NextResponse } from 'next/server';
import { subscribePriceAlert, unsubscribePriceAlert } from '@/lib/server-store';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const numberId = Number(body.numberId);
    const number = String(body.number || '').trim();
    const currentPrice = Number(body.currentPrice);
    const targetPrice = Number(body.targetPrice);
    const contact = String(body.contact || '').trim();

    if (!Number.isFinite(numberId) || !number || !Number.isFinite(currentPrice)) {
      return NextResponse.json({ error: 'Invalid number details.' }, { status: 400 });
    }
    if (!Number.isFinite(targetPrice) || targetPrice <= 0) {
      return NextResponse.json({ error: 'Enter a valid target price.' }, { status: 400 });
    }
    if (contact.length < 5) {
      return NextResponse.json({ error: 'Enter a valid email or WhatsApp phone.' }, { status: 400 });
    }

    const res = subscribePriceAlert({
      numberId,
      number,
      currentPrice,
      targetPrice,
      contact,
    });

    return NextResponse.json({
      success: true,
      alertId: res.alertId,
      duplicate: res.duplicate,
      message: res.duplicate
        ? 'You already have an active price-drop alert for this number.'
        : 'Price drop alert saved. We will notify you only if the price drops to your target.',
    });
  } catch {
    return NextResponse.json({ error: 'Invalid alert request.' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id') || '';
  const contact = searchParams.get('contact') || undefined;

  if (!id && !contact) {
    return NextResponse.json({ error: 'Alert id or contact required.' }, { status: 400 });
  }

  const removed = unsubscribePriceAlert(id, contact);
  if (!removed) {
    return NextResponse.json({ error: 'Active alert not found.' }, { status: 404 });
  }

  return NextResponse.json({ success: true, message: 'Unsubscribed from price drop alerts.' });
}
