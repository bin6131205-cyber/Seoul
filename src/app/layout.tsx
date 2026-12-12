import type { Metadata } from 'next';
import './globals.css';
import Layout from '@/components/Layout';

export const metadata: Metadata = {
  title: {
    default: 'Seoul｜韩国旅行综合指南与旅行规划平台',
    template: '%s｜Seoul',
  },
  description: '韩国旅行攻略、机票与住宿比价入口、旅行计划管理、购物地图与演唱会追星指南。覆盖首尔与釜山。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
