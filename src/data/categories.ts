import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "attraction",
    name: "景点",
    description: "宫殿、地标、自然风景与展馆，第一次去韩国必看的去处。",
    icon: "landmark",
    image: "/images/home/category-attraction.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（景福宫前换岗仪式实拍）",
  },
  {
    slug: "food",
    name: "美食",
    description: "烤肉、炸鸡、市场小吃与传统料理，按地区和类型整理。",
    icon: "food",
    image: "/images/home/category-food.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（广藏市场实拍）",
  },
  {
    slug: "cafe",
    name: "咖啡厅",
    description: "圣水洞、延南洞、涯月的特色咖啡厅与甜品店。",
    icon: "cafe",
    image: "/images/home/category-cafe.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（圣水洞街道实拍）",
  },
  {
    slug: "shopping",
    name: "购物",
    description: "明洞美妆、狎鸥亭时尚、东大门批发与免税店。",
    icon: "shopping",
    image: "/images/home/category-shopping.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（新世界百货明洞本店实拍）",
  },
  {
    slug: "stay",
    name: "住宿",
    description: "交通便利的住宿区域与选择思路，按出行目的挑选。",
    icon: "stay",
    image: "/images/home/category-stay.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（乐天酒店首尔本店实拍）",
  },
  {
    slug: "experience",
    name: "体验活动",
    description: "韩服体验、汗蒸幕、展览与手作课程。",
    icon: "experience",
    image: "/images/home/category-experience.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（南山首尔塔与城墙夜景实拍）",
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
