import type { Region } from "./types";

export const regions: Region[] = [
  {
    slug: "seoul",
    name: "首尔",
    nameEn: "SEOUL",
    tagline: "城市漫游 · 潮流购物 · K-pop",
    description:
      "传统宫殿与潮流街区在同一个城市里并存。白天逛景福宫与北村韩屋村，下午去圣水洞和延南洞喝咖啡、看快闪店，夜里到汉江边吹风。首尔适合第一次去韩国，也适合反复去。",
    image: "/images/cover/seoul.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（乐天世界塔与首尔天际线实拍）",
    gettingThere:
      "仁川国际机场（ICN）与金浦国际机场（GMP）都服务首尔。仁川机场可乘机场铁路 AREX、机场大巴或出租车进城；金浦机场离市区更近，可换乘地铁 5 号线、9 号线与机场铁路。",
    highlights: ["景福宫与北村", "圣水洞咖啡厅", "汉江夜景", "明洞与狎鸥亭购物"],
  },
  {
    slug: "busan",
    name: "釜山",
    nameEn: "BUSAN",
    tagline: "海滨城市 · 海鲜美食 · 慢节奏",
    description:
      "韩国的第二大城市，节奏比首尔慢，海岸线更长。海云台与广安里是海滩与夜景的代表，甘川文化村和白浅文化村保留了山坡上的彩色房屋，札嘎其市场能吃到最新鲜的海鲜。",
    image: "/images/cover/busan.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（海东龙宫寺实拍）",
    gettingThere:
      "金海国际机场（PUS）服务釜山，可乘轻轨换乘地铁或乘机场巴士进城。从首尔出发可乘 KTX 或 SRT 高速列车，约 2.5 小时抵达釜山站。",
    highlights: ["海云台海滩", "广安里夜景", "甘川文化村", "札嘎其市场海鲜"],
  },
  {
    slug: "jeju",
    name: "济州岛",
    nameEn: "JEJU",
    tagline: "自然风光 · 海岛旅行 · 自驾路线",
    description:
      "火山与海构成的岛屿，适合放慢速度自驾环岛。城山日出峰与涉地可支在东侧，柱状节理带与中文旅游区在西南，涯月与月汀里是海景咖啡厅最集中的地方。",
    image: "/images/cover/jeju.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（山房山与油菜花田实拍）",
    gettingThere:
      "济州国际机场（CJU）是进出济州岛的唯一下机场，从金浦或釜山飞过来约 1 小时。岛上公共交通以公交为主，租车自驾更方便；国际驾照或韩国认可的驾照才能租车。",
    highlights: ["城山日出峰", "牛岛", "涯月海景咖啡", "汉拿山徒步"],
  },
];

export function getRegion(slug: string) {
  return regions.find((r) => r.slug === slug);
}
