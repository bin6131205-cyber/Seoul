import Link from 'next/link';
import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import { SHOPPING_GUIDE } from '@/data/stores';
import { PLACES } from '@/data/places';
import PlaceCard from '@/components/PlaceCard';
import { href } from '@/lib/utils';

export const metadata: Metadata = {
  title: '韩国购物指南',
  description: 'Daiso 与 Olive Young 商品分类、热门商品、购物攻略、门店查询与官方网站。',
};

export default function ShoppingPage() {
  const shoppingPlaces = PLACES.filter((p) => p.category === '购物').slice(0, 6);

  return (
    <>
      <PageHead
        eyebrow="Shopping · 韩国购物"
        title="韩国购物指南"
        lead="重点整理 Daiso 与 Olive Young 的商品分类、热门商品、购物攻略和门店查询。本站不展示实时价格与促销信息。"
      />
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {(['daiso', 'olive-young'] as const).map((key) => {
              const g = SHOPPING_GUIDE[key];
              return (
                <div key={key} className="card pad-lg">
                  <div className="row-between">
                    <h2 className="h2">{g.name}</h2>
                    <span style={{ width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, background: key === 'daiso' ? '#fdecef' : '#f3f0fb', color: key === 'daiso' ? '#c2415c' : '#5b4bb7' }}>
                      {key === 'daiso' ? 'D' : 'OY'}
                    </span>
                  </div>
                  <p className="small muted mt">{g.intro}</p>

                  <h3 className="h4 mt-lg">商品分类</h3>
                  <div className="row mt-sm" style={{ gap: 6 }}>{g.categories.map((c) => <span className="tag" key={c}>{c}</span>)}</div>

                  <h3 className="h4 mt-lg">热门商品</h3>
                  <div className="row mt-sm" style={{ gap: 6 }}>{g.popular.map((c) => <span className="tag tag-accent" key={c}>{c}</span>)}</div>

                  <h3 className="h4 mt-lg">购物攻略</h3>
                  <ul className="small muted mt-sm">
                    {g.tips.map((t) => <li key={t} style={{ padding: '3px 0' }}>· {t}</li>)}
                  </ul>

                  <div className="card-footer row">
                    <Link className="btn btn-primary btn-sm" href={href(`/stores/${key}`)}>查询门店地图</Link>
                    <a className="btn btn-secondary btn-sm" href={g.official} target="_blank" rel="noopener noreferrer">官方网站 ↗</a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="section-head mt-lg">
            <div><h2>购物区域与商圈</h2><p>这些区域适合安排半天到一天的购物行程。</p></div>
            <Link className="text-link" href={href('/categories')}>查看全部分类 →</Link>
          </div>
          <div className="grid grid-3">
            {shoppingPlaces.map((p) => <PlaceCard key={p.id} place={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}
