import type { PackingItem } from '@/lib/types';

const base: [string, string][] = [
  ['护照', '共同'],
  ['签证 / 入境所需材料', '共同'],
  ['机票行程单', '共同'],
  ['酒店订单', '共同'],
  ['手机', '个人'],
  ['充电器', '个人'],
  ['转换插头（韩国 C/F 型，两圆孔 220V）', '共同'],
  ['交通卡（T-money / WOWPASS）', '共同'],
  ['现金（韩元）', '共同'],
  ['银行卡', '个人'],
  ['手机卡或 eSIM', '个人'],
  ['常用药品', '个人'],
  ['衣物', '个人'],
  ['个人用品', '个人'],
];

export function defaultPackingList(planId: string): PackingItem[] {
  return base.map(([label, owner], i) => ({
    id: `${planId}-pack-${i}`,
    label,
    checked: false,
    owner,
    custom: false,
  }));
}

export const EXPENSE_CATEGORIES = [
  '往返机票', '酒店住宿', '韩国交通', '餐饮', '购物', 'Daiso',
  'Olive Young', '演唱会门票', '追星消费', '景点门票', '其他支出',
] as const;

/** 参考汇率来源说明；实际换算请使用工具类页面的实时来源。 */
export const EXCHANGE_RATE_SOURCES = [
  { name: 'Naver 金融（환율）', url: 'https://finance.naver.com/marketindex/', note: '韩元/人民币参考汇率，请以页面更新时间为准' },
  { name: '中国银行外汇牌价', url: 'https://www.boc.cn/sourcedb/whpj/', note: '人民币官方牌价参考' },
];

export const EMERGENCY_CONTACTS = [
  { name: '警察', number: '112', note: '韩国全国警察紧急电话' },
  { name: '火警 / 急救', number: '119', note: '火灾与医疗急救' },
  { name: '旅游咨询热线', number: '1330', note: '韩国旅游发展局，提供多语言服务' },
  { name: '中国驻韩国大使馆领保', number: '+82-2-755-9116', note: '领事保护与协助，请以使馆官网公布为准' },
];
