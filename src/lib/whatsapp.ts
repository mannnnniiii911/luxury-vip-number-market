export const WHATSAPP_NUMBER = '916290969079';

export function openEnquireWhatsApp(number: string, badgeOrTitle?: string, price?: number) {
  const priceStr = price ? ` - ₹${Number(price).toLocaleString('en-IN')}` : '';
  const text = encodeURIComponent(
    `Hello VIP Numbers, I want to enquire about VIP Mobile Number: ${number} (${badgeOrTitle || 'VIP'}${priceStr}). Please share the booking details.`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
}

export function openBuyNowWhatsApp(number: string, badgeOrTitle?: string, price?: number) {
  const priceStr = price ? ` for ₹${Number(price).toLocaleString('en-IN')}` : '';
  const text = encodeURIComponent(
    `Hello VIP Concierge, I want to Buy Now VIP Mobile Number: ${number} (${badgeOrTitle || 'VIP'}${priceStr}). Please share the booking and instant porting details.`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
}

export function openEscrowBuyWhatsApp(title: string, number: string, carrier: string, price: number) {
  const text = encodeURIComponent(
    `Hello VIP Concierge, I wish to complete escrow purchase for ${title} (${number}) on ${carrier} at ₹${Number(price).toLocaleString('en-IN')}.`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
}

export function openConciergeWhatsApp() {
  const text = encodeURIComponent(
    'Hello VIP Number Shop, I would like to inquire about reserving an exclusive VIP mobile number.'
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
}

export function openMultiEnquireWhatsApp(items: Array<{ number: string; price: number; id?: number }>) {
  if (!items || items.length === 0) return;
  const lines = items
    .map((i, idx) => `${idx + 1}. ${i.number} — ₹${Number(i.price).toLocaleString('en-IN')}${i.id ? ` (Ref #${i.id})` : ''}`)
    .join('\n');
  const text = encodeURIComponent(
    `Hello VIP Number Shop, I am interested in the following ${items.length} VIP mobile number(s):\n${lines}\n\nPlease share availability and booking details.`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
}
