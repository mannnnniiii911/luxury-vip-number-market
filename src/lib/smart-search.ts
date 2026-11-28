import { VipNumber } from '@luxury-vip/shared-types';
import { SearchMatchMode } from '@/types/marketplace';
import { analyzeNumberPattern, extractDigits } from './patterns';

export function matchesSmartSearch(
  item: VipNumber,
  rawQuery: string,
  mode: SearchMatchMode = 'contains'
): boolean {
  const q = rawQuery.trim().toLowerCase();
  const qDigits = extractDigits(q);
  const numDigits = extractDigits(item.rawNumber || item.number);

  // Pattern-only modes (work even when query is empty)
  if (mode === 'repeating' || mode === 'sequential' || mode === 'mirror' || mode === 'double') {
    const analysis = analyzeNumberPattern(numDigits);
    const matchesPattern =
      (mode === 'repeating' && (analysis.patterns.includes('Repeating') || analysis.patterns.includes('High Repeat'))) ||
      (mode === 'sequential' && analysis.isSequential) ||
      (mode === 'mirror' && analysis.isMirror) ||
      (mode === 'double' && analysis.isDoublePattern);

    if (!matchesPattern) return false;
    if (!q) return true;
    return numDigits.includes(qDigits || q);
  }

  if (!q) return true;

  if (mode === 'exact') {
    return qDigits ? numDigits === qDigits : item.number.toLowerCase() === q;
  }
  if (mode === 'startsWith') {
    return qDigits ? numDigits.startsWith(qDigits) : item.number.toLowerCase().startsWith(q);
  }
  if (mode === 'endsWith') {
    return qDigits ? numDigits.endsWith(qDigits) : item.number.toLowerCase().endsWith(q);
  }

  // Default 'contains'
  return (
    item.number.toLowerCase().includes(q) ||
    numDigits.includes(qDigits || q) ||
    (item.title && item.title.toLowerCase().includes(q)) ||
    (item.sum !== null && item.sum !== undefined && item.sum.toString() === q) ||
    (item.root !== null && item.root !== undefined && item.root.toString() === q)
  );
}
