import { NextRequest, NextResponse } from 'next/server';
import { recordEnquiry } from '@/lib/server-store';

const WHATSAPP_NUMBER = '916290969079';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { number, numberTitle, price, name, phone, circle } = body;

    if (!number || typeof number !== 'string') {
      return NextResponse.json({ error: 'Number is required' }, { status: 400 });
    }

    const enquiry = recordEnquiry({
      number,
      numberTitle,
      price: typeof price === 'number' ? price : undefined,
      name,
      phone,
      circle,
    });

    const circleStr = circle ? ` Circle: ${circle}.` : '';
    const priceStr = price ? ` (Listed: ₹${Number(price).toLocaleString('en-IN')})` : '';
    const text = encodeURIComponent(
      `Hello VIP Number Shop, my name is ${enquiry.name}. I am enquiring about VIP Mobile Number: ${number}${priceStr} [${enquiry.id}].${circleStr} Phone: ${enquiry.phone}. Please share booking & UPC details.`
    );
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;

    return NextResponse.json({
      success: true,
      message: 'Enquiry recorded! Connecting you with our VIP desk.',
      whatsappUrl,
      enquiry,
    });
  } catch {
    return NextResponse.json(
      { error: 'Invalid enquiry payload' },
      { status: 400 }
    );
  }
}
