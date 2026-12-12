'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import FavoriteButton from '@/components/FavoriteButton';
import { STORES, SHOPPING_GUIDE } from '@/data/stores';
import type { Store } from '@/lib/types';
import { kakaoMapUrl, naverMapUrl } from '@/data/platforms';
import { copyText, href } from '@/lib/utils';
import { useApp } from '@/lib/store';

export default function StoreExplorer({ brand }: { brand: 'daiso' | 'olive-young' }) {
  const { notify } = useApp();
  const [q, setQ] = useState('');
  const [region, setRegion] = useState<'all' | 'seoul' | 'busan'>('all');
  const [area, setArea] = useState('全部');
  const guide = SHOPPING_GUIDE[brand];
  const stores = useMemo(() => STORES.filter((s) => s.brand === brand), [brand]);

  const areas = useMemo(() => ['全部', ...Array.from(new Set(stores.map((s) => s.area)))], [stores]);
  const filtered = useMemo(() => stores.filter((s) => {
    if (region !== 'all' && s.region !== region) return false;
    if (area !== '全部' && s.area !== area) return false;
    if (!q.trim()) return true;
    return `${s.name} ${s.nameKo} ${s.area} ${s.address} ${s.nearestStation}`.toLowerCase().includes(q.trim().toLowerCase());
  }), [stores, region, area, q]);

  function addToPlan(s: Store) {
    sessionStorage.setItem('seoul:itinerary-prefill', JSON.stringify({
      title: s.name, address: s.address, mapQuery: s.naverQuery, category: s.brand === 'daiso' ? 'Daiso' : 'Olive Young',
    }));
    notify('已记下门店，请在计划中选择日期保存');
  }

  return (
    <>
      <PageHead
        eyebrow={brand === 'daiso' ? 'Daiso Map · 门店地图' : 'Olive Young Map · 门店地图'}
        title={brand === 'daiso' ? 'Daiso 门店地图' : 'Olive Young 门店地图'}
        lead={`按商圈收录首尔与釜山门店，支持关键词搜索与地区筛选。门店地址、营业时间与营业状态未逐一核实，请以官方门店查询和地图信息为准。`}
      />

      <section className="section">
        <div className="container with-sidebar">
          <div>
            <div className="card mb">
              <div className="form-grid-3">
                <div className="field"><label>关键词搜索</label><input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="门店名 / 商圈 / 韩文名" /></div>
                <div className="field"><label>城市</label>
                  <select className="select" value={region} onChange={(e) => { setRegion(e.target.value as typeof region); setArea('全部'); }}>
                    <option value="all">全部</option><option value="seoul">首尔</option><option value="busan">釜山</option>
                  </select>
                </div>
                <div className="field"><label>区域</label>
                  <select className="select" value={area} onChange={(e) => setArea(e.target.value)}>{areas.map((a) => <option key={a}>{a}</option>)}</select>
                </div>
              </div>
              <div className="row-between mt"><span className="small muted">找到 {filtered.length} 家门店</span><span className="tiny muted">营业时间未核实</span></div>
            </div>

            {filtered.length === 0 ? (
              <div className="empty"><h3>没有匹配的门店</h3><p>试试其他商圈，或用官方门店查询查找具体分店。</p></div>
            ) : (
              <div className="stack-sm">
                {filtered.map((s) => (
                  <div key={s.id} className="store-row">
                    <div className="img-frame ratio-1-1" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: brand === 'daiso' ? '#fdecef' : '#f3f0fb', color: brand === 'daiso' ? '#c2415c' : '#5b4bb7', fontWeight: 800, fontSize: 18 }}>
                      {brand === 'daiso' ? 'D' : 'OY'}
                    </div>
                    <div>
                      <div className="row" style={{ gap: 8 }}><strong>{s.name}</strong><span className="tag">{s.region === 'seoul' ? '首尔' : '釜山'} · {s.area}</span></div>
                      <div className="small muted mt-sm">{s.nameKo} · 🚇 {s.nearestStation}</div>
                      <div className="small muted">📍 {s.address}</div>
                      <div className="small muted">🕒 {s.hours}{!s.hoursVerified && <span className="tag tag-warn" style={{ marginLeft: 6 }}>未核实</span>}</div>
                      {s.note && <div className="small muted mt-sm">{s.note}</div>}
                    </div>
                    <div className="row">
                      <a className="btn btn-secondary btn-sm" href={naverMapUrl(s.naverQuery)} target="_blank" rel="noopener noreferrer">Naver 导航</a>
                      <a className="btn btn-secondary btn-sm" href={kakaoMapUrl(s.naverQuery)} target="_blank" rel="noopener noreferrer">Kakao 导航</a>
                      <button className="btn btn-ghost btn-sm" onClick={async () => { const ok = await copyText(s.address); notify(ok ? '地址已复制' : '复制失败'); }}>复制地址</button>
                      <FavoriteButton compact item={{ id: s.id, type: brand === 'daiso' ? 'Daiso' : 'Olive Young', name: s.name, region: s.region === 'seoul' ? '首尔' : '釜山', area: s.area }} />
                      <Link className="btn btn-ghost btn-sm" href={href('/plan/?tab=每日行程')} onClick={() => addToPlan(s)}>加入计划</Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <aside className="sidebar">
            <div className="map-embed">
              <div style={{ fontSize: 28 }}>◎</div>
              <strong>门店位置</strong>
              <div className="small">本站不编造门店坐标。点击每家门店的 Naver 或 Kakao 导航，即可在地图上查看准确位置与实时营业状态。</div>
              <a className="btn btn-secondary btn-sm mt" href={guide.official} target="_blank" rel="noopener noreferrer">官方门店查询 ↗</a>
            </div>
            <div className="card">
              <h3 className="h3 mb">{guide.name} 购物指南</h3>
              <p className="small muted">{guide.intro}</p>
              <h4 className="h4 mt">商品分类</h4>
              <div className="row mt-sm" style={{ gap: 6 }}>{guide.categories.map((c) => <span className="tag" key={c}>{c}</span>)}</div>
              <h4 className="h4 mt">热门商品</h4>
              <ul className="small muted mt-sm">{guide.popular.map((p) => <li key={p}>· {p}</li>)}</ul>
              <h4 className="h4 mt">购物攻略</h4>
              <ul className="small muted mt-sm">{guide.tips.map((t) => <li key={t}>· {t}</li>)}</ul>
              <a className="text-link mt" style={{ display: 'inline-block' }} href={guide.official} target="_blank" rel="noopener noreferrer">官方网站 ↗</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
