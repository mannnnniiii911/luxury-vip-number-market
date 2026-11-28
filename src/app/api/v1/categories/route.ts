import { NextResponse } from 'next/server';
import numbersData from '../../../../../public/data/numbers.json';
import { VipNumber, CategorySummary } from '@luxury-vip/shared-types';
import { matchesPatternCategory } from '@/lib/patterns';

const inventory: VipNumber[] = numbersData as VipNumber[];

const CATEGORIES = [
  'All',
  'AB AB',
  'AA BB',
  'AB BA',
  'AABB',
  'ABAB',
  'AAA',
  'AAAAA',
  '786 Series',
  'VIP Numbers',
  'Repeating Numbers',
  'Fancy Numbers',
];

export async function GET() {
  const result: CategorySummary[] = CATEGORIES.map((name) => {
    if (name === 'All') {
      return { name, count: inventory.length };
    }
    const count = inventory.filter((item) => matchesPatternCategory(item, name)).length;
    return { name, count };
  });

  return NextResponse.json(result, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
