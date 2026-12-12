import Link from 'next/link';
import { href } from '@/lib/utils';

const COLS = [
  {
    title: '核心功能',
    links: [
      { label: '机票查询', path: '/flights' },
      { label: '住宿比价', path: '/hotels' },
      { label: '旅行计划', path: '/plans' },
      { label: '预算管理', path: '/plans' },
    ],
  },
  {
    title: '旅行指南',
    links: [
      { label: '首尔攻略', path: '/guide/seoul' },
      { label: '釜山攻略', path: '/guide/busan' },
      { label: '住宿区域指南', path: '/hotels#areas' },
      { label: '交通指南', path: '/transport' },
    ],
  },
  {
    title: '购物与工具',
    links: [
      { label: 'Daiso 门店', path: '/stores/daiso' },
      { label: 'Olive Young 门店', path: '/stores/olive-young' },
      { label: '实用网站', path: '/useful-sites' },
      { label: '实用工具', path: '/tools' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 12 }}>
              <strong>Seoul</strong>
              <span>서울 · KOREA TRAVEL</span>
            </div>
            <p>韩国旅行攻略、机票与住宿比价入口、旅行计划管理、购物地图与追星指南。</p>
            <p className="tiny" style={{ marginTop: 10 }}>无需注册，打开即可使用。</p>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((l) => (
                <Link key={l.label} href={href(l.path)}>{l.label}</Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Seoul Travel Guide</span>
          <span>
            价格与实时信息均来自各平台；本站展示的是搜索跳转入口，不提供虚假报价。
          </span>
        </div>
      </div>
    </footer>
  );
}
