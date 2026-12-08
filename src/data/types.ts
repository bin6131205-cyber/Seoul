/** 全局数据类型定义 */

export type RegionSlug = "seoul" | "busan" | "jeju";

export type CategorySlug =
  | "attraction"
  | "food"
  | "cafe"
  | "shopping"
  | "stay"
  | "experience";

export interface Region {
  slug: RegionSlug;
  name: string;
  nameEn: string;
  tagline: string;
  description: string;
  /** 相对 public/images 的路径，如 /images/seoul/cover.jpg */
  image: string;
  imageCredit?: string;
  /** 机场、交通等概述 */
  gettingThere: string;
  highlights: string[];
}

export interface Place {
  id: string;
  name: string;
  nameEn?: string;
  region: RegionSlug;
  category: CategorySlug;
  /** 简短介绍，1-2 句 */
  summary: string;
  /** 详情介绍，可多段，以数组形式存储 */
  description: string[];
  image: string;
  imageCredit?: string;
  /**
   * 配图说明。当官方图库中缺少该主题的实拍、只能使用同城的其他官方实拍时，
   * 在此处如实说明配图实际内容，避免让读者误以为图片就是该地点本身。
   */
  imageNote?: string;
  /** 英文地址或可读地址 */
  address: string;
  /** 地图检索关键词（用于 Naver/Kakao 搜索链接） */
  mapQuery: string;
  /** 官方或推荐查询链接 */
  officialUrl?: string;
  officialLabel?: string;
  /** 交通说明 */
  transport?: string;
  tags?: string[];
}

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  icon: string;
  image: string;
  imageCredit?: string;
}

/** 交通条目 */
export interface TransportItem {
  id: string;
  group: TransportGroup;
  name: string;
  nameEn?: string;
  description: string;
  /** 适用地区 */
  area: string;
  /** 关键说明，条目化 */
  notes: string[];
  officialUrl: string;
  officialLabel: string;
  /** 额外查询入口 */
  extraLinks?: { label: string; url: string }[];
  image?: string;
  /** 图片来源署名（仅收录可核实的官方实拍） */
  imageCredit?: string;
  /** 机场大巴专栏用 */
  isAirportBus?: boolean;
}

export type TransportGroup =
  | "airport"
  | "airportTransfer"
  | "city"
  | "rail"
  | "intercity"
  | "card"
  | "map";

export interface Venue {
  id: string;
  name: string;
  nameKo?: string;
  city: "首尔" | "仁川" | "釜山";
  address: string;
  addressKo?: string;
  capacity?: string;
  officialUrl: string;
  nearestStation: string;
  transportNotes: string;
  notes: string[];
  image: string;
  imageCredit?: string;
  mapQuery: string;
  isPrimary: boolean;
}

export interface Company {
  id: string;
  name: string;
  nameKo?: string;
  intro: string;
  address: string;
  officialUrl: string;
  mapQuery: string;
  /** 公开活动/艺人信息入口 */
  activityNote: string;
  /** 关联艺人（公开信息） */
  artists?: string;
  image?: string;
}

/** K-pop 活动。activityType 区分官方与粉丝自发 */
export interface KpopEvent {
  id: string;
  name: string;
  artist: string;
  venue: string;
  city: string;
  /** 开始日期 YYYY-MM-DD */
  startDate: string;
  /** 结束日期 YYYY-MM-DD，单日活动与开始日期相同 */
  endDate: string;
  /** official = 官方活动；fan = 粉丝自发活动 */
  activityType: "official" | "fan";
  category: "演唱会" | "签售" | "快闪" | "生日应援" | "音乐节目" | "专辑发售";
  bookingMethod: string;
  officialUrl: string;
  officialAnnouncement: string;
  mapQuery: string;
  /** 来源核实说明 */
  verification: string;
}

export interface KpopChannel {
  id: string;
  name: string;
  category: "专辑店" | "官方周边" | "快闪店" | "粉丝平台" | "签售活动" | "音乐节目" | "票务";
  description: string;
  url: string;
  official: boolean;
}

export interface ToolSite {
  id: string;
  name: string;
  category: "翻译" | "地图" | "旅游" | "交通" | "购票" | "购物";
  purpose: string;
  description: string;
  url: string;
}
