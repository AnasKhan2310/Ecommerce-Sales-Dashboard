import { CurrencyCode, DateDisplayFormat } from '../types/analytics';

export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  label: string;
  decimals: number;
}

export const SUPPORTED_CURRENCIES: CurrencyOption[] = [
  { code: 'USD', symbol: '$', label: 'US Dollar', decimals: 2 },
  { code: 'PKR', symbol: 'Rs ', label: 'Pakistani Rupee', decimals: 0 },
  { code: 'INR', symbol: '₹', label: 'Indian Rupee', decimals: 0 },
  { code: 'GBP', symbol: '£', label: 'British Pound', decimals: 2 },
  { code: 'EUR', symbol: '€', label: 'Euro', decimals: 2 },
  { code: 'AED', symbol: 'AED ', label: 'UAE Dirham', decimals: 2 },
  { code: 'SAR', symbol: 'SAR ', label: 'Saudi Riyal', decimals: 2 },
  { code: 'CAD', symbol: 'C$', label: 'Canadian Dollar', decimals: 2 },
  { code: 'AUD', symbol: 'A$', label: 'Australian Dollar', decimals: 2 },
  { code: 'SGD', symbol: 'S$', label: 'Singapore Dollar', decimals: 2 },
  { code: 'MYR', symbol: 'RM ', label: 'Malaysian Ringgit', decimals: 2 },
  { code: 'BDT', symbol: '৳', label: 'Bangladeshi Taka', decimals: 0 },
  { code: 'TRY', symbol: '₺', label: 'Turkish Lira', decimals: 2 },
  { code: 'JPY', symbol: '¥', label: 'Japanese Yen', decimals: 0 },
  { code: 'CHF', symbol: 'CHF ', label: 'Swiss Franc', decimals: 2 }
];

const CURRENCY_CONFIG: Record<CurrencyCode, CurrencyOption> = SUPPORTED_CURRENCIES.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<CurrencyCode, CurrencyOption>
);

export function isSupportedCurrency(code: unknown): code is CurrencyCode {
  return typeof code === 'string' && Object.prototype.hasOwnProperty.call(CURRENCY_CONFIG, code);
}

export function getCurrencyOption(code: CurrencyCode): CurrencyOption {
  return CURRENCY_CONFIG[code] ?? CURRENCY_CONFIG.USD;
}

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatCurrency(value: number, currency: CurrencyCode = 'USD', compact = false): string {
  const cfg = getCurrencyOption(currency);
  if (!Number.isFinite(value)) return `${cfg.symbol}0`;

  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (compact) {
    if (abs >= 1_000_000) return `${sign}${cfg.symbol}${(abs / 1_000_000).toFixed(2)}M`;
    if (abs >= 1_000) return `${sign}${cfg.symbol}${(abs / 1_000).toFixed(1)}k`;
  }

  return `${sign}${cfg.symbol}${abs.toLocaleString('en-US', {
    minimumFractionDigits: abs >= 1000 && cfg.decimals === 2 ? 0 : cfg.decimals,
    maximumFractionDigits: cfg.decimals
  })}`;
}

export function formatNumber(value: number): string {
  return Number.isFinite(value) ? Math.round(value).toLocaleString('en-US') : '0';
}

export function formatDecimal(value: number, digits = 1): string {
  return Number.isFinite(value)
    ? value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
    : '0';
}

export function formatPercent(value: number, includeSign = false): string {
  if (!Number.isFinite(value)) return '0.0%';
  return `${includeSign && value > 0 ? '+' : ''}${value.toFixed(1)}%`;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatDateDisplay(isoDate: string, format: DateDisplayFormat = 'DD MMM YYYY'): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}/.test(isoDate)) return isoDate || '—';
  const [y, m, d] = isoDate.slice(0, 10).split('-');
  if (format === 'YYYY-MM-DD') return `${y}-${m}-${d}`;
  if (format === 'MM/DD/YYYY') return `${m}/${d}/${y}`;
  const monthIdx = Math.max(0, Math.min(11, Number(m) - 1));
  return `${Number(d)} ${SHORT_MONTHS[monthIdx]} ${y}`;
}

export function formatMonthLabel(monthKey: string): string {
  if (!/^\d{4}-\d{2}$/.test(monthKey)) return monthKey;
  const [y, m] = monthKey.split('-');
  const monthIdx = Math.max(0, Math.min(11, Number(m) - 1));
  return `${SHORT_MONTHS[monthIdx]} ${y}`;
}
