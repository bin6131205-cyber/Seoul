import type { Metadata } from 'next';
import StoreExplorer from '@/components/StoreExplorer';

export const metadata: Metadata = {
  title: 'Olive Young 门店地图',
  description: '首尔与釜山 Olive Young 门店查询、地图导航与购物攻略。',
};

export default function OliveYoungPage() {
  return <StoreExplorer brand="olive-young" />;
}
