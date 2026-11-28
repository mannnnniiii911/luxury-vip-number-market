import { NextRequest, NextResponse } from 'next/server';
import { recordNumberView } from '@/lib/server-store';

export async function POST(
  _req: NextRequest,
  context: { params: { id: string } }
) {
  const id = Number(context.params.id);
  if (Number.isFinite(id) && id > 0) {
    recordNumberView(id);
  }
  return NextResponse.json({ ok: true });
}
