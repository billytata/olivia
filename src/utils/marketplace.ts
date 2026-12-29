import { CommissionRule, Currency, Product, SizeSystem } from '../types';

export const CURRENCY_RATES: Record<Currency, number> = {
  EUR: 1,
  GBP: 0.85,
  USD: 1.08,
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  EUR: '€',
  GBP: '£',
  USD: '$',
};

export function convertFromEur(amountEur: number, currency: Currency): number {
  return Math.round(amountEur * CURRENCY_RATES[currency]);
}

export function formatPrice(amountEur: number, currency: Currency): string {
  const converted = convertFromEur(amountEur, currency);
  const formatted = new Intl.NumberFormat(currency === 'USD' ? 'en-US' : 'fr-FR', {
    maximumFractionDigits: 0,
  }).format(converted);
  return currency === 'USD' ? `$${formatted}` : `${formatted} ${CURRENCY_SYMBOLS[currency]}`;
}

export function formatSize(product: Product, system: SizeSystem): string {
  return product.size[system] || product.size.INTL || 'TU';
}

function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

export function fuzzyMatch(query: string, target: string): boolean {
  const q = normalize(query);
  if (!q) return true;
  const t = normalize(target);
  if (t.includes(q)) return true;

  const qTokens = q.split(/\s+/).filter(Boolean);
  const tTokens = t.split(/[\s\-.,/]+/).filter(Boolean);

  return qTokens.every((qt) => {
    if (t.includes(qt)) return true;
    const maxDist = qt.length <= 3 ? 1 : qt.length <= 6 ? 2 : 2;
    return tTokens.some((tt) => levenshtein(qt, tt) <= maxDist || (qt.length >= 4 && tt.startsWith(qt.slice(0, 3))));
  });
}

export function computeFeeBreakdown(
  priceEur: number,
  sellerType: 'particulier' | 'pro',
  currency: Currency,
  flow: 'direct' | 'authenticated',
  rules: CommissionRule[]
) {
  const localizedPrice = convertFromEur(priceEur, currency);
  const matched =
    rules.find(
      (r) =>
        r.sellerType === sellerType &&
        r.currency === currency &&
        localizedPrice >= r.minPrice &&
        (r.maxPrice === null || localizedPrice <= r.maxPrice)
    ) ||
    rules.find((r) => r.sellerType === sellerType) ||
    rules[0];

  const commissionPercent = matched?.commissionPercent ?? 0;
  const paymentProcessingPercent = matched?.paymentProcessingPercent ?? 0;
  const buyerServiceFeePercent = matched?.buyerServiceFeePercent ?? 0;
  const authFeeEur = flow === 'authenticated' ? Math.round((matched?.authFeeFlat ?? 0) / CURRENCY_RATES[currency]) : 0;

  const commissionEur = Math.round((priceEur * commissionPercent) / 100);
  const paymentFeeEur = Math.round((priceEur * paymentProcessingPercent) / 100);
  const buyerFeeEur = Math.round((priceEur * buyerServiceFeePercent) / 100);
  const sellerNetEur = Math.max(0, priceEur - commissionEur - paymentFeeEur);

  return {
    ruleLabel: matched?.label ?? 'Barème démo',
    commissionPercent,
    paymentProcessingPercent,
    buyerServiceFeePercent,
    commissionEur,
    paymentFeeEur,
    buyerFeeEur,
    authFeeEur,
    sellerNetEur,
  };
}

export function estimateTaxAndDuty(subtotalEur: number, shipFromCountry: string, shipToCountry: string) {
  const euCountries = ['FR', 'IT', 'ES', 'DE', 'BE', 'NL', 'PT'];
  const fromEu = euCountries.includes(shipFromCountry);
  const toEu = euCountries.includes(shipToCountry);

  if (fromEu && toEu) {
    // Exemple de TVA incluse/estimée en démo UE
    return {
      shippingEur: shipFromCountry === shipToCountry ? 9 : 16,
      taxEur: 0,
      dutyEur: 0,
      note: 'Expédition intra-UE : pas de droits de douane (TVA selon régime vendeur — à définir).',
    };
  }
  if (shipToCountry === 'GB') {
    return {
      shippingEur: 22,
      taxEur: Math.round(subtotalEur * 0.2),
      dutyEur: Math.round(subtotalEur * 0.04),
      note: 'Estimation démo hors UE vers Royaume-Uni (TVA & douane — barèmes officiels à définir).',
    };
  }
  if (shipToCountry === 'US') {
    return {
      shippingEur: 28,
      taxEur: Math.round(subtotalEur * 0.08),
      dutyEur: Math.round(subtotalEur * 0.05),
      note: 'Estimation démo hors UE vers États-Unis (taxes & douane — barèmes officiels à définir).',
    };
  }
  return {
    shippingEur: 24,
    taxEur: Math.round(subtotalEur * 0.2),
    dutyEur: Math.round(subtotalEur * 0.04),
    note: 'Estimation démo import international (règles fiscales exactes à définir).',
  };
}

export function safeLoad<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeSave<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota localStorage ignoré silencieusement
  }
}

export const COUNTRY_LABELS: Record<string, string> = {
  FR: 'France',
  IT: 'Italie',
  ES: 'Espagne',
  DE: 'Allemagne',
  BE: 'Belgique',
  GB: 'Royaume-Uni',
  US: 'États-Unis',
  JP: 'Japon',
};
