import type { Airport } from '@/lib/types';

/** 出发机场：仅山东三个机场 */
export const ORIGIN_AIRPORTS: Airport[] = [
  { code: 'YNT', name: '烟台蓬莱国际机场', city: '烟台', country: '中国' },
  { code: 'TNA', name: '济南遥墙国际机场', city: '济南', country: '中国' },
  { code: 'TAO', name: '青岛胶东国际机场', city: '青岛', country: '中国' },
];

/** 韩国目的地机场：首尔两个 + 釜山一个 */
export const DESTINATION_AIRPORTS: Airport[] = [
  { code: 'ICN', name: '仁川国际机场', city: '首尔', country: '韩国', region: 'seoul' },
  { code: 'GMP', name: '金浦国际机场', city: '首尔', country: '韩国', region: 'seoul' },
  { code: 'PUS', name: '金海国际机场', city: '釜山', country: '韩国', region: 'busan' },
];

export const DESTINATION_CITIES = [
  { value: 'seoul', label: '首尔', airports: ['ICN', 'GMP'] },
  { value: 'busan', label: '釜山', airports: ['PUS'] },
] as const;

export function airportByCode(code: string): Airport | undefined {
  return [...ORIGIN_AIRPORTS, ...DESTINATION_AIRPORTS].find((a) => a.code === code);
}

export const CABIN_CLASSES = [
  { value: 'economy', label: '经济舱' },
  { value: 'premium', label: '超级经济舱' },
  { value: 'business', label: '商务舱' },
];
