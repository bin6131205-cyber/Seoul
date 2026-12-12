import type { Metadata } from 'next';
import StoreExplorer from '@/components/StoreExplorer';

export const metadata: Metadata = {
  title: 'Daiso 门店地图',
  description: '首尔与釜山 Daiso 门店查询、地图导航与购物攻略。',
};

export default function DaisoPage() {
  return <StoreExplorer brand="daiso" />;
}
