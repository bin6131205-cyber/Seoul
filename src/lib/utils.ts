export function uid(prefix = 'id'): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function todayISO(): string {
  const d = new Date();
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
}

export function addDaysISO(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
}

export function dateRange(startISO: string, endISO: string): string[] {
  const out: string[] = [];
  if (!startISO || !endISO) return out;
  let cur = startISO;
  let guard = 0;
  while (cur <= endISO && guard < 60) {
    out.push(cur);
    cur = addDaysISO(cur, 1);
    guard += 1;
  }
  return out;
}

export function daysUntil(iso: string): number | null {
  if (!iso) return null;
  const target = new Date(`${iso}T00:00:00`).getTime();
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((target - today) / 86400000);
}

export function formatDateCN(iso: string): string {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  return `${y}年${Number(m)}月${Number(d)}日`;
}

export function formatMoney(amount: number, currency: 'CNY' | 'KRW' = 'CNY'): string {
  const symbol = currency === 'CNY' ? '¥' : '₩';
  const value = Number.isFinite(amount) ? amount : 0;
  return `${symbol}${value.toLocaleString('zh-CN', { maximumFractionDigits: 0 })}`;
}

export function parseAmount(v: string): number {
  const n = Number(String(v).replace(/[^0-9.-]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

/** 只用于用户手动输入的汇率换算；不提供伪实时汇率。 */
export function convertCurrency(amount: number, from: 'CNY' | 'KRW', to: 'CNY' | 'KRW', rate: number): number {
  if (!Number.isFinite(rate) || rate <= 0) return 0;
  if (from === to) return amount;
  return from === 'CNY' ? amount * rate : amount / rate;
}

export function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
  }
  return Promise.resolve(false);
}

export function basePath(): string {
  return process.env.NEXT_PUBLIC_BASE_PATH || '';
}

/**
 * 用于 next/link 与 router.push：Next.js 会自动加上 basePath，
 * 因此这里必须返回不带 basePath 的路径，否则会出现 /Seoul/Seoul/。
 */
export function href(path: string): string {
  return path.startsWith('/') ? path : `/${path}`;
}

/** 用于原生 form action / window.location 等不经过 Next.js 的场景 */
export function fullHref(path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${basePath()}${p}`;
}
