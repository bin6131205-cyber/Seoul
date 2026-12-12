'use client';

import { useState } from 'react';
import PageHead from '@/components/PageHead';
import FavoriteButton from '@/components/FavoriteButton';
import ImageWithFallback from '@/components/ImageWithFallback';
import Link from 'next/link';
import { VENUES } from '@/data/venues';
import { COMPANY_NOTICE } from '@/data/importedContent';
import { href } from '@/lib/utils';
import { naverMapUrl, kakaoMapUrl } from '@/data/platforms';

export default function VenuesPage() {
  const [type, setType] = useState<'全部' | '演唱会场馆' | '娱乐公司'>('全部');
  const [city, setCity] = useState<'全部' | 'seoul' | 'busan'>('全部');
  const filtered = VENUES.filter((v) => (type === '全部' || v.type === type) && (city === '全部' || v.region === city));

  return (
    <>
      <PageHead
        eyebrow="K-pop · 追星指南"
        title="演唱会场馆与娱乐公司"
        lead="整理常见演唱会场馆与娱乐公司的公开信息。总部与场馆内部一般不对外开放，请勿影响办公与演出秩序。"
      />
      <section className="section">
        <div className="container">
          <div className="row-between mb-lg">
            <div className="chip-row">
              <button className={`chip ${type === '全部' ? 'active' : ''}`} onClick={() => setType('全部')}>全部</button>
              <button className={`chip ${type === '演唱会场馆' ? 'active' : ''}`} onClick={() => setType('演唱会场馆')}>演唱会场馆</button>
              <button className={`chip ${type === '娱乐公司' ? 'active' : ''}`} onClick={() => setType('娱乐公司')}>娱乐公司</button>
            </div>
            <div className="chip-row">
              <button className={`chip ${city === '全部' ? 'active' : ''}`} onClick={() => setCity('全部')}>全部城市</button>
              <button className={`chip ${city === 'seoul' ? 'active' : ''}`} onClick={() => setCity('seoul')}>首尔</button>
              <button className={`chip ${city === 'busan' ? 'active' : ''}`} onClick={() => setCity('busan')}>釜山</button>
            </div>
          </div>

          {filtered.length === 0 ? <div className="empty"><h3>没有匹配的地点</h3></div> : (
            <div className="grid grid-3">
              {filtered.map((v) => (
                <div key={v.id} className="card">
                  <ImageWithFallback src={v.image} alt={v.name} ratio="16-9" label={v.name} glyph="✧" />
                  {v.photoCredit && <div className="tiny muted" style={{ padding: '6px 0 0' }}>图片：{v.photoCredit}</div>}
                  <div className="row-between mt-sm">
                    <span className={`tag ${v.type === '演唱会场馆' ? 'tag-accent' : 'tag-info'}`}>{v.type}</span>
                    <span className="tiny muted">{v.region === 'seoul' ? '首尔' : '釜山'} · {v.area}</span>
                  </div>
                  <h3 className="h3 mt-sm">{v.name}</h3>
                  <div className="tiny muted">{v.nameKo}</div>
                  <p className="small muted mt-sm">{v.intro}</p>
                  <div className="small muted mt-sm">📍 {v.address}</div>
                  <div className="small muted">🚇 {v.station || '请以地图导航为准'}</div>
                  {v.capacity && <div className="small muted">👥 {v.capacity}</div>}
                  <div className="notice notice-warn mt-sm"><span>ⓘ</span><span>{v.note}</span></div>
                  <div className="card-footer row">
                    <a className="btn btn-secondary btn-sm" href={naverMapUrl(v.mapQuery || v.nameKo || v.name)} target="_blank" rel="noopener noreferrer">Naver 地图</a>
                    <a className="btn btn-secondary btn-sm" href={kakaoMapUrl(v.mapQuery || v.nameKo || v.name)} target="_blank" rel="noopener noreferrer">Kakao 地图</a>
                    <a className="btn btn-ghost btn-sm" href={v.website} target="_blank" rel="noopener noreferrer">官网 ↗</a>
                    <FavoriteButton compact item={{ id: v.id, type: v.type, name: v.name, region: v.region === 'seoul' ? '首尔' : '釜山', area: v.area }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="notice notice-warn mt-lg"><span>ⓘ</span><span>{COMPANY_NOTICE}</span></div>
          <div className="row mt-lg">
            <Link className="btn btn-primary" href={href('/kpop')}>查看 K-pop 追星指南 →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
