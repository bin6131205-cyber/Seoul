export type Region = 'seoul' | 'busan';

export type PlaceCategory = '景点' | '美食' | '咖啡厅' | '购物' | '住宿' | '体验活动';

export interface Place {
  id: string;
  name: string;
  nameKo?: string;
  region: Region;
  area: string;
  category: PlaceCategory;
  description: string;
  address: string;
  nearestStation: string;
  transport: string;
  website?: string;
  image?: string;
  photoCredit?: string;
  /** 配图实际画面说明（当图片并非该地点本体时如实标注） */
  photoNote?: string;
  /** 来自已有项目的详细背景介绍，详情页使用 */
  details?: string[];
  tags?: string[];
  /** Naver Map search query / place id when verified */
  naverQuery?: string;
  kakaoQuery?: string;
}

export interface TransportItem {
  id: string;
  group: string;
  name: string;
  nameEn?: string;
  description: string;
  area: string;
  notes?: string[];
  official: string;
  officialLabel: string;
  extraLinks?: { label: string; url: string }[];
  image?: string;
  photoCredit?: string;
  isAirportBus?: boolean;
}

export interface KpopEvent {
  id: string;
  name: string;
  artist: string;
  venue: string;
  city: string;
  startDate: string;
  endDate: string;
  activityType: 'official' | 'fan';
  category: string;
  bookingMethod: string;
  officialUrl: string;
  officialAnnouncement: string;
  mapQuery: string;
  verification: string;
}

export interface KpopChannel {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
  official: boolean;
}

export interface KpopGuide {
  id: string;
  title: string;
  text: string;
}

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: '中国' | '韩国';
  region?: Region;
}

export interface FlightQuery {
  from: string;
  to: string;
  tripType: 'oneway' | 'round';
  departDate: string;
  returnDate: string;
  adults: number;
  children: number;
  cabin: string;
}

export interface HotelQuery {
  city: Region;
  area: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  roomType: string;
  accommodationType: '酒店' | '民宿' | '不限';
  budgetMin: string;
  budgetMax: string;
}

export interface Store {
  id: string;
  brand: 'daiso' | 'olive-young';
  name: string;
  nameKo: string;
  region: Region;
  area: string;
  address: string;
  hours: string;
  hoursVerified: boolean;
  nearestStation: string;
  image?: string;
  photoCredit?: string;
  naverQuery: string;
  officialUrl: string;
  note?: string;
}

export interface AreaGuide {
  id: string;
  name: string;
  nameKo: string;
  region: Region;
  transport: string;
  shopping: string;
  surroundings: string;
  stayFeature: string;
  suitableFor: string[];
}

export interface ItineraryItem {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  title: string;
  category: PlaceCategory | 'Daiso' | 'Olive Young' | '酒店' | '其他';
  address: string;
  mapQuery: string;
  transport: string;
  estimatedCost: number;
  note: string;
  order: number;
}

export interface FlightRecord {
  id: string;
  from: string;
  to: string;
  airline: string;
  flightNo: string;
  departTime: string;
  arriveTime: string;
  date: string;
  price: number;
  currency: 'CNY' | 'KRW';
  platform: string;
  note: string;
}

export interface HotelRecord {
  id: string;
  name: string;
  address: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  price: number;
  currency: 'CNY' | 'KRW';
  platform: string;
  bookingUrl: string;
  note: string;
}

export type ExpenseCategory =
  | '往返机票'
  | '酒店住宿'
  | '韩国交通'
  | '餐饮'
  | '购物'
  | 'Daiso'
  | 'Olive Young'
  | '演唱会门票'
  | '追星消费'
  | '景点门票'
  | '其他支出';

export interface Expense {
  id: string;
  amount: number;
  currency: 'CNY' | 'KRW';
  category: ExpenseCategory;
  payer: string;
  shared: boolean;
  splitWith: string;
  date: string;
  note: string;
  createdBy: string;
  updatedAt: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  brand: string;
  referencePrice: string;
  quantity: number;
  purchased: boolean;
  note: string;
}

export interface PackingItem {
  id: string;
  label: string;
  checked: boolean;
  owner: string;
  custom: boolean;
}

export interface PlanIdea {
  id: string;
  author: string;
  text: string;
  updatedAt: string;
}

export interface TravelPlan {
  id: string;
  title: string;
  departDate: string;
  returnDate: string;
  origin: string;
  destination: string;
  travelers: string[];
  budget: number;
  note: string;
  createdAt: string;
  updatedAt: string;
  ownerKey: string;
  shareToken: string;
  archived: boolean;
  itinerary: ItineraryItem[];
  flights: FlightRecord[];
  hotels: HotelRecord[];
  expenses: Expense[];
  shopping: ShoppingItem[];
  packing: PackingItem[];
  ideas: PlanIdea[];
}

export interface FavoriteItem {
  id: string;
  type: PlaceCategory | 'Daiso' | 'Olive Young' | '酒店' | '演唱会场馆' | '娱乐公司';
  name: string;
  region: string;
  area: string;
  image?: string;
  addedAt: string;
}

export interface Venue {
  id: string;
  name: string;
  nameKo: string;
  type: '演唱会场馆' | '娱乐公司';
  region: 'seoul' | 'busan';
  area: string;
  intro: string;
  address: string;
  station: string;
  website: string;
  note: string;
  image?: string;
  photoCredit?: string;
  mapQuery?: string;
  capacity?: string;
}

export interface UsefulSite {
  id: string;
  name: string;
  category: '翻译' | '地图' | '旅游' | '交通' | '购票' | '购物';
  usage: string;
  intro: string;
  url: string;
}
