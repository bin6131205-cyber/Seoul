import { Suspense } from 'react';
import type { Metadata } from 'next';
import PlanClient from '@/components/PlanClient';

export const metadata: Metadata = {
  title: '旅行计划详情',
  description: '管理每日行程、预算、购物清单、出行清单与分享链接。',
};

export default function PlanPage() {
  return (
    <Suspense fallback={<div className="container section"><div className="card">正在载入计划…</div></div>}>
      <PlanClient />
    </Suspense>
  );
}
