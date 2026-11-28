import { NextRequest, NextResponse } from 'next/server';
import { matchesPriceRange } from '@/lib/price-ranges';
import { getMergedInventory } from '@/lib/server-store';
import { matchesSmartSearch } from '@/lib/smart-search';
import { matchesPatternCategory } from '@/lib/patterns';
import { SearchMatchMode } from '@/types/marketplace';

function maxRepeatCount(raw: string): number {
  if (!raw) return 0;
  const freq: Record<string, number> = {};
  for (const ch of raw) {
    if (ch >= '0' && ch <= '9') freq[ch] = (freq[ch] || 0) + 1;
  }
  const vals = Object.values(freq);
  return vals.length > 0 ? Math.max(...vals) : 0;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category') || 'All';
  const search = (searchParams.get('search') || '').trim();
  const mode = (searchParams.get('mode') || 'contains') as SearchMatchMode;
  const price = searchParams.get('price') || 'all';
  const sort = searchParams.get('sort') || 'default';
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '30', 10);

  const inventory = getMergedInventory();

  const filtered = inventory.filter((item) => {
    const matchesCategory = matchesPatternCategory(item, category);
    const matchesSearch = matchesSmartSearch(item, search, mode);
    const matchesPrice = matchesPriceRange(item.price, price);
    return matchesCategory && matchesSearch && matchesPrice;
  });

  if (sort === 'repeat-first' || sort === 'default') {
    filtered.sort((a, b) => {
      const priceDiff = (a.price || 0) - (b.price || 0);
      if (priceDiff !== 0) return priceDiff;
      return maxRepeatCount(b.rawNumber) - maxRepeatCount(a.rawNumber);
    });
  } else if (sort === 'price-asc' || sort === 'price_asc') {
    filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
  } else if (sort === 'price-desc' || sort === 'price_desc') {
    filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
  } else if (sort === 'repeating') {
    filtered.sort((a, b) => maxRepeatCount(b.rawNumber) - maxRepeatCount(a.rawNumber));
  } else if (sort === 'sum') {
    filtered.sort((a, b) => (a.sum || 0) - (b.sum || 0));
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginatedData = filtered.slice(startIndex, startIndex + limit);
  const hasMore = Math.max(0, total - page * limit);

  return NextResponse.json({
    data: paginatedData,
    meta: {
      total,
      page,
      limit,
      totalPages,
      hasMore,
    },
  });
}
