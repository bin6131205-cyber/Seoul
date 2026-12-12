import type { Store } from '@/lib/types';

export const DAISO_OFFICIAL = 'https://www.daisomall.co.kr/';
export const OLIVE_YOUNG_OFFICIAL = 'https://www.oliveyoung.co.kr/';

const daiso = (
  id: string, name: string, nameKo: string, region: 'seoul' | 'busan', area: string,
  station: string, query: string, note?: string,
): Store => ({
  id, brand: 'daiso', name, nameKo, region, area,
  address: `${area}商圈内（详细门牌请以官方门店查询为准）`,
  hours: '请以官方门店查询或地图为准',
  hoursVerified: false,
  nearestStation: station,
  naverQuery: query,
  officialUrl: DAISO_OFFICIAL,
  note,
});

const olive = (
  id: string, name: string, nameKo: string, region: 'seoul' | 'busan', area: string,
  station: string, query: string, note?: string,
): Store => ({
  id, brand: 'olive-young', name, nameKo, region, area,
  address: `${area}商圈内（详细门牌请以官方门店查询为准）`,
  hours: '请以官方门店查询或地图为准',
  hoursVerified: false,
  nearestStation: station,
  naverQuery: query,
  officialUrl: OLIVE_YOUNG_OFFICIAL,
  note,
});

/** 门店按商圈收录；不提供未经核实的精确门牌、营业时间与营业状态。 */
export const STORES: Store[] = [
  // ---------- DAISO ----------
  daiso('daiso-myeongdong', 'Daiso 明洞店', '다이소 명동점', 'seoul', '明洞', '地铁 4 号线明洞站', '다이소 명동'),
  daiso('daiso-hongdae', 'Daiso 弘大店', '다이소 홍대점', 'seoul', '弘大', '地铁 2 号线弘益大学站', '다이소 홍대'),
  daiso('daiso-seongsu', 'Daiso 圣水店', '다이소 성수점', 'seoul', '圣水', '地铁 2 号线圣水站', '다이소 성수'),
  daiso('daiso-gangnam', 'Daiso 江南店', '다이소 강남점', 'seoul', '江南', '地铁 2 号线江南站', '다이소 강남역'),
  daiso('daiso-dongdaemun', 'Daiso 东大门店', '다이소 동대문점', 'seoul', '东大门', '地铁 1/4 号线东大门站', '다이소 동대문'),
  daiso('daiso-jamsil', 'Daiso 蚕室店', '다이소 잠실점', 'seoul', '蚕室', '地铁 2/8 号线蚕室站', '다이소 잠실'),
  daiso('daiso-seomyeon', 'Daiso 西面店', '다이소 서면점', 'busan', '西面', '釜山地铁 1/2 号线西面站', '다이소 서면'),
  daiso('daiso-nampo', 'Daiso 南浦洞店', '다이소 남포점', 'busan', '南浦洞', '釜山地铁 1 号线南浦站', '다이소 남포동'),
  daiso('daiso-haeundae', 'Daiso 海云台店', '다이소 해운대점', 'busan', '海云台', '釜山地铁 2 号线海云台站', '다이소 해운대'),

  // ---------- OLIVE YOUNG ----------
  olive('oy-myeongdong', 'Olive Young 明洞旗舰店', '올리브영 명동 플래그십', 'seoul', '明洞', '地铁 4 号线明洞站', '올리브영 명동 플래그십', '旗舰店规模较大，热门时段人多'),
  olive('oy-hongdae', 'Olive Young 弘大店', '올리브영 홍대점', 'seoul', '弘大', '地铁 2 号线弘益大学站', '올리브영 홍대점'),
  olive('oy-seongsu', 'Olive Young 圣水店', '올리브영 성수점', 'seoul', '圣水', '地铁 2 号线圣水站', '올리브영 성수점'),
  olive('oy-gangnam', 'Olive Young 江南店', '올리브영 강남점', 'seoul', '江南', '地铁 2 号线江南站', '올리브영 강남역점'),
  olive('oy-apgujeong', 'Olive Young 狎鸥亭店', '올리브영 압구정점', 'seoul', '狎鸥亭', '地铁 3 号线狎鸥亭站', '올리브영 압구정점'),
  olive('oy-dongdaemun', 'Olive Young 东大门店', '올리브영 동대문점', 'seoul', '东大门', '地铁 1/4 号线东大门站', '올리브영 동대문점'),
  olive('oy-jamsil', 'Olive Young 蚕室店', '올리브영 잠실점', 'seoul', '蚕室', '地铁 2/8 号线蚕室站', '올리브영 잠실점'),
  olive('oy-seomyeon', 'Olive Young 西面店', '올리브영 서면점', 'busan', '西面', '釜山地铁 1/2 号线西面站', '올리브영 서면점'),
  olive('oy-nampo', 'Olive Young 南浦洞店', '올리브영 남포점', 'busan', '南浦洞', '釜山地铁 1 号线南浦站', '올리브영 남포동점'),
  olive('oy-haeundae', 'Olive Young 海云台店', '올리브영 해운대점', 'busan', '海云台', '釜山地铁 2 号线海云台站', '올리브영 해운대점'),
];

export function storesByBrand(brand: 'daiso' | 'olive-young'): Store[] {
  return STORES.filter((s) => s.brand === brand);
}

/** 购物指南内容：不展示实时价格与促销，避免编造。 */
export const SHOPPING_GUIDE = {
  daiso: {
    name: 'Daiso（다이소）',
    intro: '韩国最大的平价生活用品连锁店之一，适合采购小物、收纳、文具、旅行分装用品与伴手礼。',
    categories: ['生活杂货', '收纳整理', '文具', '美妆工具', '厨房用品', '旅行小物'],
    popular: ['分装瓶与收纳袋', '压缩袋', '便携手持小物', '贴纸与包装材料', '旅行用衣架'],
    tips: [
      '门店分布广，建议按当天的行程区域就近查找，不必专门绕路。',
      '部分商品仅线下门店贩售，线上商城库存与门店不完全一致。',
      '热门区域门店在周末人流较多，建议避开晚高峰。',
    ],
    official: DAISO_OFFICIAL,
  },
  'olive-young': {
    name: 'Olive Young（올리브영）',
    intro: '韩国代表性的健康与美妆连锁店，护肤品、彩妆、美妆工具与保健品类齐全。',
    categories: ['护肤品', '彩妆', '美妆工具', '洗护', '保健食品', '香氛'],
    popular: ['人气面膜', '防晒产品', '气垫与底妆', '唇部产品', '洗护小样套装'],
    tips: [
      '明洞等旗舰店品类最全，但人多；社区店更适合补货。',
      '产品规格与套装组合常调整，购买前请在店内确认。',
      '退税适用门店与最低消费金额以门店现场公告为准。',
    ],
    official: OLIVE_YOUNG_OFFICIAL,
  },
} as const;
