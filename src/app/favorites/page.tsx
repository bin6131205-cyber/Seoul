'use client';

import { useState } from 'react';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import ImageWithFallback from '@/components/ImageWithFallback';
import { useApp } from '@/lib/store';
import { naverMapUrl, kakaoMapUrl } from '@/data/platforms';
import { href, fullHref, formatDateCN } from '@/lib/utils';

const TYPES = ['全部', '景点', '美食', '咖啡厅', '购物', '住宿', 'Daiso', 'Olive Young', '演唱会场馆', '娱乐公司'] as const;
const TABS = TYPES;

export default function FavoritesPage() {
  const { favorites, toggleFavorite, plans, ready, notify } = useApp();
  const [type, setType] = useState<(typeof TYPES)[number]>('全部');
  const [planId, setPlanId] = useState('');
  const filtered = favorites.filter((f) => type === '全部' || f.type === type);

  function addToPlan(name: string, area: string) {
    if (!planId) { notify('请先选择旅行计划'); return; }
    const date = plans.find((p) => p.id === planId)?.departDate;
    sessionStorage.setItem('seoul:itinerary-prefill', JSON.stringify({
      title: name, address: area, mapQuery: name, date,
    }));
    notify('已记下地点，请在计划中选择日期保存');
    window.location.href = fullHref(`/plan/?id=${planId}&tab=每日行程`);
  }

  if (!ready) return <div className="container section"><div className="card">正在载入收藏…</div></div>;

  return (
    <>
      <PageHead eyebrow="Favorites · 收藏夹" title="我的收藏" lead="收藏景点、餐厅、咖啡厅、酒店、门店与场馆，并把它们直接加入旅行计划。" />
      <section className="section">
        <div className="container">
          <div className="card mb">
            <div className="row-between">
              <div className="chip-row">
                {TABS.map((t) => <button key={t} className={`chip ${type === t ? 'active' : ''}`} onClick={() => setType(t)}>{t}</button>)}
              </div>
              {plans.length > 0 && (
                <div className="row">
                  <select className="select" style={{ width: 190 }} value={planId} onChange={(e) => setPlanId(e.target.value)}>
                    <option value="">选择要加入的计划</option>
                    {plans.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                  </select>
                </div>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <h3>还没有收藏</h3>
              <p>在地点卡片上点击「收藏」即可保存到这里。</p>
              <Link className="btn btn-primary mt" href={href('/guide/seoul')}>去逛首尔攻略</Link>
            </div>
          ) : (
            <div className="grid grid-4 keep-2">
              {filtered.map((f) => (
                <div key={f.id} className="card card-hover">
                  <ImageWithFallback src={f.image} alt={f.name} ratio="4-3" glyph="☆" label={f.name} />
                  <div className="row-between mt-sm">
                    <span className="tag tag-accent">{f.type}</span>
                    <span className="tiny muted">{f.region} · {f.area}</span>
                  </div>
                  <h3 className="h3 mt-sm">{f.name}</h3>
                  <div className="tiny muted mt-sm">收藏于 {formatDateCN(f.addedAt.slice(0, 10))}</div>
                  <div className="card-footer row">
                    <a className="btn btn-secondary btn-sm" href={naverMapUrl(f.name)} target="_blank" rel="noopener noreferrer">地图</a>
                    <a className="btn btn-secondary btn-sm" href={kakaoMapUrl(f.name)} target="_blank" rel="noopener noreferrer">Kakao</a>
                    <button className="btn btn-ghost btn-sm" onClick={() => addToPlan(f.name, f.area)}>加入计划</button>
                    <button className="btn btn-danger btn-sm" onClick={() => toggleFavorite({ id: f.id, type: f.type, name: f.name, region: f.region, area: f.area, image: f.image })}>取消</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
