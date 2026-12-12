import type { Metadata } from 'next';
import PlaceExplorer from '@/components/PlaceExplorer';
import { placesByRegion } from '@/data/places';

export const metadata: Metadata = {
  title: '首尔旅行指南',
  description: '明洞、圣水、弘大、江南、景福宫、北村韩屋村等首尔地点攻略。',
};

export default function SeoulGuidePage() {
  const places = placesByRegion('seoul');
  return (
    <PlaceExplorer
      eyebrow="Seoul Guide · 首尔"
      title="首尔旅行指南"
      lead="18 个常去地点，按分类与区域筛选，可直接收藏、打开地图或加入旅行计划。"
      places={places}
    />
  );
}
