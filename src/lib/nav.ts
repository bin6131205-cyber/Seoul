/**
 * 全站导航配置
 * ------------
 * 放在 lib 中是刻意的：SiteHeader 是 Client Component，
 * 若从它导出常量，Server Component（如 SiteFooter）在预渲染阶段
 * 拿到的是 client reference 而不是真实数组，运行期会报 map is not a function。
 */
export interface NavItem {
  href: string;
  label: string;
}

export const navItems: NavItem[] = [
  { href: "/", label: "首页" },
  { href: "/regions", label: "地区探索" },
  { href: "/categories", label: "旅行分类" },
  { href: "/transport", label: "交通指南" },
  { href: "/venues", label: "演唱会场馆" },
  { href: "/entertainment", label: "娱乐公司" },
  { href: "/kpop", label: "K-pop 追星" },
  { href: "/tools", label: "实用工具" },
  { href: "/planner", label: "我的旅行计划" },
];
