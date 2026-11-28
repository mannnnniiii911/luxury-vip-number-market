export interface PatternAnalysis {
  patterns: string[];
  maxRepeatDigit: string | null;
  maxRepeatCount: number;
  isMirror: boolean;
  isSequential: boolean;
  isDoublePattern: boolean;
  endingDigits: string;
}

export function extractDigits(raw: string): string {
  return (raw || '').replace(/\D/g, '');
}

export function analyzeNumberPattern(rawNumber: string): PatternAnalysis {
  const digits = extractDigits(rawNumber);
  const patterns: string[] = [];

  // Repeating digit frequency & consecutive run
  const freq: Record<string, number> = {};
  let maxConsec = 1;
  let curConsec = 1;
  let maxRepeatDigit: string | null = null;
  let maxCount = 0;

  for (let i = 0; i < digits.length; i++) {
    const ch = digits[i];
    freq[ch] = (freq[ch] || 0) + 1;
    if (freq[ch] > maxCount) {
      maxCount = freq[ch];
      maxRepeatDigit = ch;
    }
    if (i > 0 && digits[i] === digits[i - 1]) {
      curConsec++;
      if (curConsec > maxConsec) maxConsec = curConsec;
    } else {
      curConsec = 1;
    }
  }

  if (maxConsec >= 4) patterns.push('Repeating');
  else if (maxCount >= 4) patterns.push('High Repeat');

  // Consecutive sequences (length >= 4 ascending or descending)
  let isSequential = false;
  for (let i = 0; i <= digits.length - 4; i++) {
    const d0 = Number(digits[i]);
    const d1 = Number(digits[i + 1]);
    const d2 = Number(digits[i + 2]);
    const d3 = Number(digits[i + 3]);
    if ((d1 === d0 + 1 && d2 === d1 + 1 && d3 === d2 + 1) || (d1 === d0 - 1 && d2 === d1 - 1 && d3 === d2 - 1)) {
      isSequential = true;
      break;
    }
  }
  if (isSequential) patterns.push('Sequential');

  // Mirror (palindrome in last 6 or 4+4)
  const last6 = digits.slice(-6);
  const last4 = digits.slice(-4);
  const isMirror =
    (last6.length === 6 && last6 === last6.split('').reverse().join('')) ||
    (digits.length >= 8 && digits.slice(-8, -4) === digits.slice(-4).split('').reverse().join('')) ||
    (last4.length === 4 && last4[0] === last4[3] && last4[1] === last4[2] && last4[0] !== last4[1]);
  if (isMirror) patterns.push('Mirror');

  // Double-digit pattern (AABBCC or ABABAB)
  const tail6 = digits.slice(-6);
  const isDoublePattern =
    tail6.length === 6 &&
    ((tail6[0] === tail6[1] && tail6[2] === tail6[3] && tail6[4] === tail6[5]) ||
      (tail6[0] === tail6[2] && tail6[2] === tail6[4] && tail6[1] === tail6[3] && tail6[3] === tail6[5]));
  if (isDoublePattern) patterns.push('Double-Digit');

  // Premium endings
  if (digits.endsWith('00001') || digits.endsWith('0001') || digits.endsWith('0000') || digits.endsWith('9999') || digits.endsWith('8888') || digits.endsWith('2222') || digits.endsWith('786')) {
    patterns.push('Premium Ending');
  }

  if (patterns.length === 0) {
    patterns.push('Memorable');
  }

  return {
    patterns,
    maxRepeatDigit,
    maxRepeatCount: maxCount,
    isMirror,
    isSequential,
    isDoublePattern,
    endingDigits: digits.slice(-4),
  };
}
