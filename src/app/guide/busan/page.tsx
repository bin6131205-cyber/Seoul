import type { Metadata } from 'next';
import PlaceExplorer from '@/components/PlaceExplorer';
import { placesByRegion } from '@/data/places';

export const metadata: Metadata = {
  title: '釜山旅行指南',
  description: '海云台、广安里、南浦洞、甘川文化村、札嘎其市场等釜山地点攻略。',
};

export default function BusanGuidePage() {
  return (
    <PlaceExplorer
      eyebrow="Busan Guide · 釜山"
      title="釜山旅行指南"
      lead="12 个常去地点，覆盖海滩、文化村、市场与商圈；支持搜索、筛选、收藏与地图导航。"
      places={placesByRegion('busan')}
    />
  );
}
