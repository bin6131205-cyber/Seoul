'use client';

import { useMemo, useState } from 'react';
import PageHead from '@/components/PageHead';
import PlaceCard from '@/components/PlaceCard';
import type { Place, Region } from '@/lib/types';

const CATEGORIES = ['全部', '景点', '美食', '咖啡厅', '购物', '住宿', '体验活动'] as const;

export default function PlaceExplorer({
  eyebrow, title, lead, places, regionFilter = false, compact = false,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  places: Place[];
  regionFilter?: boolean;
  compact?: boolean;
}) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('全部');
  const [area, setArea] = useState('全部');
  const [region, setRegion] = useState<'all' | Region>('all');

  const areas = useMemo(() => {
    const list = Array.from(new Set(places.filter((p) => region === 'all' || p.region === region).map((p) => p.area)));
    return ['全部', ...list.sort((a, b) => a.localeCompare(b, 'zh-CN'))];
  }, [places, region]);

  const filtered = useMemo(() => places.filter((p) => {
    if (region !== 'all' && p.region !== region) return false;
    if (cat !== '全部' && p.category !== cat) return false;
    if (area !== '全部' && p.area !== area) return false;
    if (!q.trim()) return true;
    const text = `${p.name} ${p.nameKo || ''} ${p.area} ${p.description} ${p.address} ${(p.tags || []).join(' ')}`.toLowerCase();
    return text.includes(q.trim().toLowerCase());
  }), [places, q, cat, area, region]);

  return (
    <>
      <PageHead eyebrow={eyebrow} title={title} lead={lead} />
      <section className="section">
        <div className="container">
          <div className="card mb">
            <div className="form-grid-3">
              <div className="field">
                <label htmlFor="place-q">关键词搜索</label>
                <input id="place-q" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="名称 / 区域 / 地址 / 标签" />
              </div>
              <div className="field">
                <label>分类</label>
                <select className="select" value={cat} onChange={(e) => setCat(e.target.value as typeof cat)}>
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="field">
                <label>区域</label>
                <select className="select" value={area} onChange={(e) => setArea(e.target.value)}>
                  {areas.map((a) => <option key={a}>{a}</option>)}
                </select>
              </div>
            </div>
            {regionFilter && (
              <div className="chip-row mt">
                <button className={`chip ${region === 'all' ? 'active' : ''}`} onClick={() => { setRegion('all'); setArea('全部'); }}>全部城市</button>
                <button className={`chip ${region === 'seoul' ? 'active' : ''}`} onClick={() => { setRegion('seoul'); setArea('全部'); }}>首尔</button>
                <button className={`chip ${region === 'busan' ? 'active' : ''}`} onClick={() => { setRegion('busan'); setArea('全部'); }}>釜山</button>
              </div>
            )}
            <div className="row-between mt">
              <span className="small muted">找到 {filtered.length} 个地点</span>
              {(q || cat !== '全部' || area !== '全部') && <button className="btn btn-ghost btn-sm" onClick={() => { setQ(''); setCat('全部'); setArea('全部'); }}>清除筛选</button>}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty"><h3>没有匹配的地点</h3><p>试试更宽泛的关键词，或清除筛选条件。</p></div>
          ) : (
            <div className={`grid ${compact ? 'grid-4 keep-2' : 'grid-3'}`}>
              {filtered.map((p) => <PlaceCard key={p.id} place={p} />)}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
