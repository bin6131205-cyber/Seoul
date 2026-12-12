'use client';

import Link from 'next/link';
import type { Place } from '@/lib/types';
import ImageWithFallback from '@/components/ImageWithFallback';
import FavoriteButton from '@/components/FavoriteButton';
import { kakaoMapUrl, naverMapUrl } from '@/data/platforms';
import { href } from '@/lib/utils';

const GLYPH: Record<string, string> = {
  景点: '◎', 美食: '◍', 咖啡厅: '◌', 购物: '◇', 住宿: '⌂', 体验活动: '✧',
};

export default function PlaceCard({ place }: { place: Place }) {
  return (
    <article className="card card-hover place-card">
      <ImageWithFallback
        src={place.image}
        alt={place.name}
        ratio="4-3"
        glyph={GLYPH[place.category] || '✦'}
        label={place.name}
      />
      {(place.photoCredit || place.photoNote) && (
        <div className="tiny muted" style={{ padding: '6px 14px 0' }}>
          图片：{[place.photoCredit, place.photoNote].filter(Boolean).join(' · ')}
        </div>
      )}
      <div className="place-body">
        <div className="row-between">
          <span className="tag tag-accent">{place.category}</span>
          <span className="tiny muted">{place.area}</span>
        </div>
        <h3>{place.name}{place.nameKo && <span className="tiny muted" style={{ marginLeft: 6 }}>{place.nameKo}</span>}</h3>
        <p className="small muted" style={{ lineHeight: 1.6 }}>{place.description}</p>
        <div className="small muted">
          <div>📍 {place.address}</div>
          <div>🚇 {place.nearestStation}</div>
        </div>
        <div className="place-actions">
          <a className="btn btn-secondary btn-sm" href={naverMapUrl(place.naverQuery || place.name)} target="_blank" rel="noopener noreferrer">Naver 地图</a>
          <a className="btn btn-secondary btn-sm" href={kakaoMapUrl(place.kakaoQuery || place.name)} target="_blank" rel="noopener noreferrer">Kakao 地图</a>
          <FavoriteButton
            item={{
              id: place.id,
              type: place.category,
              name: place.name,
              region: place.region === 'seoul' ? '首尔' : '釜山',
              area: place.area,
              image: place.image,
            }}
            compact
          />
          <Link className="btn btn-ghost btn-sm" href={href(`/place/${place.id}`)}>详情</Link>
          <Link className="btn btn-ghost btn-sm" href={href(`/plans/?add=${place.id}`)}>加入计划</Link>
        </div>
        {place.website && (
          <a className="tiny text-link" href={place.website} target="_blank" rel="noopener noreferrer">官方网站 ↗</a>
        )}
      </div>
    </article>
  );
}
