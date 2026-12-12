import type { Metadata } from 'next';
import PlaceExplorer from '@/components/PlaceExplorer';
import { PLACES } from '@/data/places';

export const metadata: Metadata = {
  title: '旅行分类',
  description: '按景点、美食、咖啡厅、购物、住宿、体验活动浏览首尔与釜山地点。',
};

export default function CategoriesPage() {
  return (
    <PlaceExplorer
      eyebrow="Categories · 旅行分类"
      title="旅行分类"
      lead="统一的地点库：景点、美食、咖啡厅、购物、住宿与体验活动。支持关键词、城市、区域与分类筛选。"
      places={PLACES}
      regionFilter
      compact
    />
  );
}
