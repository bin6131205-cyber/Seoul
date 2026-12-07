/** 站点级常量与路径工具 */

export const SITE = {
  name: "Seoul",
  title: "Seoul · 韩国旅行综合指南",
  description:
    "首尔、釜山、济州岛三地旅行指南：景点、美食、咖啡厅、购物、住宿、体验活动、交通、演唱会场馆、K-pop 追星与实用工具。",
};

/** basePath 由构建时注入，静态导出下所有本地资源都要带此前缀 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** 生成带 basePath 的资源/路由地址 */
export function withBase(path: string): string {
  if (!path) return BASE_PATH || "/";
  if (/^https?:\/\//.test(path)) return path;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${p}`;
}

/** 图片路径：public/images 下的相对路径转为可访问地址 */
export function img(path: string): string {
  if (!path) return withBase("/images/placeholder.jpg");
  if (/^https?:\/\//.test(path)) return path;
  return withBase(path);
}

/** Naver 地图搜索链接 */
export function naverMapUrl(query: string): string {
  return `https://map.naver.com/p/search/${encodeURIComponent(query)}`;
}

/** Kakao 地图搜索链接 */
export function kakaoMapUrl(query: string): string {
  return `https://map.kakao.com/link/search/${encodeURIComponent(query)}`;
}

/** Google 地图搜索（作为备用入口，兼容非韩国网络） */
export function googleMapUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${y}年${Number(m)}月${Number(d)}日`;
}

/** 详情页路由（静态导出下需保留 trailingSlash） */
export function placeHref(id: string): string {
  return `/place/${id}/`;
}

/** 判断活动状态：必须用真实当前时间，过期不显示为进行中 */
export function eventStatus(
  startDate: string,
  endDate: string,
  now: Date = new Date()
): "upcoming" | "ongoing" | "expired" {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T23:59:59`);
  if (now < start) return "upcoming";
  if (now > end) return "expired";
  return "ongoing";
}
