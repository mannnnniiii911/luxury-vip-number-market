import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-auth';
import { getStoreSnapshot, updateEnquiryStatusAdmin } from '@/lib/server-store';
import { EnquiryStatus } from '@/types/marketplace';

const VALID_STATUSES: EnquiryStatus[] = ['New', 'Contacted', 'Interested', 'Converted', 'Closed'];

export async function GET(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const enquiries = getStoreSnapshot().enquiries;
  return NextResponse.json({ enquiries });
}

export async function PATCH(req: NextRequest) {
  const auth = requireAdmin(req);
  if (!auth.authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const id = String(body.id || '').trim();
    const status = body.status as EnquiryStatus;
    if (!id || !VALID_STATUSES.includes(status)) {
      return NextResponse.json({ error: 'Valid enquiry id and status required.' }, { status: 400 });
    }
    const updated = updateEnquiryStatusAdmin(id, status, auth.username || 'admin');
    if (!updated) {
      return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true, enquiry: updated });
  } catch {
    return NextResponse.json({ error: 'Invalid enquiry update payload.' }, { status: 400 });
  }
}
