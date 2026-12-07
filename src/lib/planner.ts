/** 个人旅行计划器的数据结构与 localStorage 读写 */

export type PlanItemType = "spot" | "food" | "cafe" | "shopping" | "stay" | "experience" | "other";

export interface PlanItem {
  id: string;
  /** 关联的站点地点 id（可选） */
  placeId?: string;
  title: string;
  type: PlanItemType;
  /** 计划日期 YYYY-MM-DD */
  date: string;
  /** 时间段，如「上午」「14:00」 */
  time?: string;
  note?: string;
  /** 是否已收藏 */
  favorite: boolean;
  createdAt: number;
}

export interface PlanBooking {
  id: string;
  /** 机票 / 住宿 / 其他 */
  kind: "flight" | "stay" | "other";
  title: string;
  /** 出发地或名称 */
  from?: string;
  to?: string;
  date?: string;
  /** 确认号 / 预订编号 */
  ref?: string;
  price?: string;
  note?: string;
  createdAt: number;
}

export interface PlanChecklist {
  id: string;
  text: string;
  done: boolean;
  /** 分类 */
  group: string;
  createdAt: number;
}

export interface PlanBudget {
  id: string;
  category: string;
  /** 金额（元） */
  amount: number;
  note?: string;
  createdAt: number;
}

export interface TripPlan {
  /** 计划名称 */
  name: string;
  /** 出发日期 */
  startDate: string;
  /** 返程日期 */
  endDate: string;
  /** 同行人 */
  companions: string;
  note: string;
}

export interface PlannerState {
  trip: TripPlan;
  items: PlanItem[];
  bookings: PlanBooking[];
  checklist: PlanChecklist[];
  budgets: PlanBudget[];
}

export const STORAGE_KEY = "seoul-travel-planner-v1";

export const emptyTrip: TripPlan = {
  name: "",
  startDate: "",
  endDate: "",
  companions: "",
  note: "",
};

export const emptyState: PlannerState = {
  trip: { ...emptyTrip },
  items: [],
  bookings: [],
  checklist: [],
  budgets: [],
};

/** 生成唯一 id */
export function uid(prefix = "id"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

/** 从 localStorage 读取，解析失败时返回空状态 */
export function loadState(): PlannerState {
  if (typeof window === "undefined") return { ...emptyState };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...emptyState };
    const parsed = JSON.parse(raw) as Partial<PlannerState>;
    return {
      trip: { ...emptyTrip, ...(parsed.trip ?? {}) },
      items: Array.isArray(parsed.items) ? parsed.items : [],
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      checklist: Array.isArray(parsed.checklist) ? parsed.checklist : [],
      budgets: Array.isArray(parsed.budgets) ? parsed.budgets : [],
    };
  } catch {
    return { ...emptyState };
  }
}

/** 写入 localStorage */
export function saveState(state: PlannerState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // 隐私模式或存储配额已满时静默失败，不影响使用
  }
}

/** 导出为 JSON 文本 */
export function exportState(state: PlannerState): string {
  return JSON.stringify(state, null, 2);
}

/** 从 JSON 文本导入 */
export function importState(text: string): PlannerState | null {
  try {
    const parsed = JSON.parse(text) as Partial<PlannerState>;
    if (!parsed || typeof parsed !== "object") return null;
    if (!Array.isArray(parsed.items) && !Array.isArray(parsed.checklist)) return null;
    return {
      trip: { ...emptyTrip, ...(parsed.trip ?? {}) },
      items: Array.isArray(parsed.items) ? parsed.items : [],
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      checklist: Array.isArray(parsed.checklist) ? parsed.checklist : [],
      budgets: Array.isArray(parsed.budgets) ? parsed.budgets : [],
    };
  } catch {
    return null;
  }
}

export const itemTypeLabels: Record<PlanItemType, string> = {
  spot: "景点",
  food: "美食",
  cafe: "咖啡厅",
  shopping: "购物",
  stay: "住宿",
  experience: "体验",
  other: "其他",
};

export const checklistGroups = [
  "证件与资金",
  "衣物",
  "电子设备",
  "药品与洗漱",
  "交通与住宿",
  "其他",
];

export const budgetCategories = [
  "交通",
  "住宿",
  "餐饮",
  "购物",
  "门票与活动",
  "其他",
];
