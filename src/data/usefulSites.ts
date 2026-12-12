import type { UsefulSite } from '@/lib/types';
import { IMPORTED_TOOLS } from '@/data/importedContent';

/** 仅收录确认存在的官方网站首页，不编造网址。 */
const BASE_SITES: UsefulSite[] = [
  { id: 'papago', name: 'Papago', category: '翻译', usage: '韩中互译', intro: 'Naver 推出的翻译服务，韩语菜单与路牌拍照翻译很实用。', url: 'https://papago.naver.com/' },
  { id: 'naver-map', name: 'Naver Map', category: '地图', usage: '韩国本地导航', intro: '韩国最常用的地图与公共交通路线查询工具。', url: 'https://map.naver.com/' },
  { id: 'kakao-map', name: 'KakaoMap', category: '地图', usage: '韩国本地导航', intro: '主流地图之一，地点搜索与步行导航体验好。', url: 'https://map.kakao.com/' },
  { id: 'visit-korea', name: 'Visit Korea', category: '旅游', usage: '韩国官方旅游信息', intro: '韩国观光公社官方旅游网站，可查景点与活动信息。', url: 'https://english.visitkorea.or.kr/' },
  { id: 'visit-seoul', name: 'Visit Seoul', category: '旅游', usage: '首尔官方旅游信息', intro: '首尔市官方旅游网站，景点、节庆与路线信息较完整。', url: 'https://english.visitseoul.net/' },
  { id: 'visit-busan', name: 'Visit Busan', category: '旅游', usage: '釜山官方旅游信息', intro: '釜山官方旅游网站，可按区域查景点与活动。', url: 'https://www.visitbusan.net/' },
  { id: 'korail', name: 'KORAIL', category: '交通', usage: '火车票查询预订', intro: '韩国铁道公社官网，可查询与购买 KTX 等车票。', url: 'https://www.korail.com/' },
  { id: 'srt', name: 'SRT', category: '交通', usage: '高速列车查询预订', intro: 'SRT 高速铁路官网，可从水西站等出发。', url: 'https://etk.srail.kr/' },
  { id: 'arex', name: 'AREX', category: '交通', usage: '机场铁路', intro: '仁川机场铁路官网，可查列车时刻与票价。', url: 'https://www.arex.or.kr/' },
  { id: 'tmoney', name: 'T-money', category: '交通', usage: '交通卡', intro: 'T-money 官方信息，了解购买、充值与使用范围。', url: 'https://www.tmoney.co.kr/' },
  { id: 'wowpass', name: 'WOWPASS', category: '交通', usage: '换汇与支付卡', intro: '面向游客的支付与交通卡，官网可查办理地点。', url: 'https://wowpass.com/' },
  { id: 'olive-young', name: 'Olive Young', category: '购物', usage: '美妆连锁', intro: '韩国代表性美妆与保健连锁店官网。', url: 'https://www.oliveyoung.co.kr/' },
  { id: 'daiso', name: 'Daiso', category: '购物', usage: '平价生活用品', intro: '韩国 Daiso 官方商城与门店信息入口。', url: 'https://www.daisomall.co.kr/' },
];

/** 合并既有项目中已核实的工具与官方入口，按 id 去重。 */
export const USEFUL_SITES: UsefulSite[] = (() => {
  const merged = [...BASE_SITES];
  for (const site of IMPORTED_TOOLS) {
    if (!merged.some((s) => s.id === site.id)) merged.push(site);
  }
  return merged;
})();

export const SITE_CATEGORIES = ['翻译', '地图', '旅游', '交通', '购票', '购物'] as const;
