'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { href } from '@/lib/utils';

const NAV = [
  { label: '机票', path: '/flights' },
  { label: '住宿', path: '/hotels' },
  { label: '旅行计划', path: '/plans' },
  { label: '首尔', path: '/guide/seoul' },
  { label: '釜山', path: '/guide/busan' },
  { label: '购物', path: '/shopping' },
  { label: '交通', path: '/transport' },
];

const MORE = [
  { label: 'Daiso 门店', path: '/stores/daiso' },
  { label: 'Olive Young 门店', path: '/stores/olive-young' },
  { label: '旅行分类', path: '/categories' },
  { label: '演唱会与娱乐公司', path: '/venues' },
  { label: 'K-pop 追星指南', path: '/kpop' },
  { label: '实用网站', path: '/useful-sites' },
  { label: '收藏夹', path: '/favorites' },
  { label: '出行清单', path: '/checklist' },
  { label: '实用工具', path: '/tools' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const clean = pathname.replace(/^\/Seoul/, '') || '/';

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link href={href('/')} className="brand" onClick={() => setOpen(false)}>
            <strong>Seoul</strong>
            <span>서울 · KOREA TRAVEL</span>
          </Link>

          <nav className="main-nav" aria-label="主导航">
            {NAV.map((item) => (
              <Link
                key={item.path}
                href={href(item.path)}
                className={clean.startsWith(item.path) ? 'active' : ''}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link href={href('/plans')} className="btn btn-primary btn-sm">我的计划</Link>
            <button
              type="button"
              className="menu-toggle"
              aria-label="打开菜单"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <nav className="mobile-menu open" aria-label="移动端导航">
          {[...NAV, ...MORE].map((item) => (
            <Link key={item.path} href={href(item.path)} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
