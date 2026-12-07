import type { ToolSite } from "./types";

/** 实用网站：只收录可核实的官方域名 */
export const toolSites: ToolSite[] = [
  // 翻译
  {
    id: "papago",
    name: "Papago",
    category: "翻译",
    purpose: "韩语翻译",
    description:
      "Naver 推出的翻译工具，支持中韩、英韩互译、图片翻译与对话翻译，是韩国旅行中最常用的翻译工具。",
    url: "https://papago.naver.com/",
  },
  // 地图
  {
    id: "naver-map",
    name: "Naver Map",
    category: "地图",
    purpose: "地图与公交导航",
    description: "韩国本地最准确的地图，公交、地铁、步行路线与实时到站都可查。",
    url: "https://map.naver.com/",
  },
  {
    id: "kakao-map",
    name: "KakaoMap",
    category: "地图",
    purpose: "地图与打车",
    description: "韩国主流地图之一，与 Kakao T 打车服务打通。",
    url: "https://map.kakao.com/",
  },
  // 旅游
  {
    id: "visit-korea",
    name: "Visit Korea",
    category: "旅游",
    purpose: "韩国旅游发展局官网",
    description: "韩国旅游发展局（KTO）官方旅游门户，景点、交通、节庆与旅行攻略。",
    url: "https://english.visitkorea.or.kr/",
  },
  {
    id: "visit-seoul",
    name: "Visit Seoul",
    category: "旅游",
    purpose: "首尔官方旅游资讯",
    description: "首尔市官方旅游网站，景点、活动、购物与交通信息。",
    url: "https://english.visitseoul.net/",
  },
  {
    id: "visit-busan",
    name: "Visit Busan",
    category: "旅游",
    purpose: "釜山官方旅游资讯",
    description: "釜山市官方旅游网站，海滩、美食与节庆信息。",
    url: "https://www.visitbusan.net/",
  },
  {
    id: "visit-jeju",
    name: "Visit Jeju",
    category: "旅游",
    purpose: "济州官方旅游资讯",
    description: "济州特别自治道官方旅游网站，景点、徒步路线与住宿信息。",
    url: "https://www.visitjeju.net/",
  },
  // 交通
  {
    id: "korail",
    name: "KORAIL",
    category: "交通",
    purpose: "火车与 KTX 订票",
    description: "韩国铁路公社官网，KTX、ITX 与普通列车查询与订票。",
    url: "https://www.letskorail.com/",
  },
  {
    id: "srt",
    name: "SRT",
    category: "交通",
    purpose: "SRT 高速列车订票",
    description: "SR 运营的高速列车官网，从水西站出发查询与订票。",
    url: "https://etk.srail.kr/",
  },
  {
    id: "arex",
    name: "AREX",
    category: "交通",
    purpose: "机场铁路信息",
    description: "仁川机场 ↔ 首尔站的机场铁路官网，查班次与票价。",
    url: "https://www.arex.or.kr/",
  },
  {
    id: "tmoney",
    name: "T-money",
    category: "交通",
    purpose: "交通卡",
    description: "韩国通用交通卡官网，购卡与使用说明。",
    url: "https://www.t-money.co.kr/",
  },
  {
    id: "wowpass",
    name: "WOWPASS",
    category: "交通",
    purpose: "游客一体卡",
    description: "面向外国游客的换汇、支付与交通一体卡。",
    url: "https://www.wowpass.io/",
  },
  // 购票
  {
    id: "interpark-ticket",
    name: "Interpark Ticket",
    category: "购票",
    purpose: "演出与活动门票",
    description: "韩国主要票务平台，演唱会、音乐剧与粉丝见面会。",
    url: "https://tickets.interpark.com/",
  },
  {
    id: "yes24-ticket",
    name: "YES24 Ticket",
    category: "购票",
    purpose: "演出门票",
    description: "韩国主要票务平台之一，演出与签售活动。",
    url: "https://ticket.yes24.com/",
  },
  {
    id: "melon-ticket",
    name: "Melon Ticket",
    category: "购票",
    purpose: "演出门票",
    description: "Melon 旗下票务平台，演唱会与音乐节目门票。",
    url: "https://ticket.melon.com/",
  },
  // 购物
  {
    id: "oliveyoung",
    name: "Olive Young",
    category: "购物",
    purpose: "美妆药妆",
    description: "韩国最大的美妆药妆连锁，全球站支持海外配送。",
    url: "https://global.oliveyoung.com/",
  },
  {
    id: "musinsa",
    name: "MUSINSA",
    category: "购物",
    purpose: "韩国时尚服饰",
    description: "韩国最大的线上时尚平台，集结本土设计师品牌。",
    url: "https://www.musinsa.com/",
  },
  {
    id: "ktown4u",
    name: "Ktown4u",
    category: "购物",
    purpose: "K-pop 专辑与周边",
    description: "面向海外粉丝的专辑与周边电商，支持国际配送。",
    url: "https://www.ktown4u.com/",
  },
  {
    id: "withmuu",
    name: "Withmuu",
    category: "购物",
    purpose: "K-pop 专辑与周边",
    description: "韩国专辑与官方周边平台。",
    url: "https://www.withmuu.com/",
  },
  {
    id: "soundwave",
    name: "Soundwave",
    category: "购物",
    purpose: "唱片与周边",
    description: "韩国线下唱片店与线上商城，常有签售活动。",
    url: "https://www.sound-wave.co.kr/",
  },
];

export const toolCategories = ["翻译", "地图", "旅游", "交通", "购票", "购物"] as const;

export function getToolsByCategory(cat: string): ToolSite[] {
  return toolSites.filter((t) => t.category === cat);
}
