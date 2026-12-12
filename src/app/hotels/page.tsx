import type { Metadata } from 'next';
import HotelsClient from '@/components/HotelsClient';

export const metadata: Metadata = {
  title: '住宿查询与比价',
  description: '首尔与釜山住宿，多平台搜索入口与入住总价比较。',
};

export default function HotelsPage() {
  return <HotelsClient />;
}
