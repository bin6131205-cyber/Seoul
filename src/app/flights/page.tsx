import { Suspense } from 'react';
import type { Metadata } from 'next';
import FlightsClient from '@/components/FlightsClient';

export const metadata: Metadata = {
  title: '机票查询与比价',
  description: '山东烟台、济南、青岛出发飞首尔与釜山，一次输入生成去哪儿、携程、同程、飞猪搜索入口。',
};

export default function FlightsPage() {
  return (
    <Suspense fallback={<div className="container section"><div className="card">正在加载查询工具…</div></div>}>
      <FlightsClient />
    </Suspense>
  );
}
