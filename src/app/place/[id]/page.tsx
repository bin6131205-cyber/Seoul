import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import ImageWithFallback from '@/components/ImageWithFallback';
import FavoriteButton from '@/components/FavoriteButton';
import { PLACES, placeById } from '@/data/places';
import { kakaoMapUrl, naverMapUrl } from '@/data/platforms';
import { href } from '@/lib/utils';

export function generateStaticParams() {
  return PLACES.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const place = placeById(id);
  return { title: place ? `${place.name}｜Seoul` : '地点｜Seoul' };
}

export default async function PlaceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const place = placeById(id);
  if (!place) notFound();

  return (
    <>
      <PageHead
        eyebrow={`${place.region === 'seoul' ? '首尔' : '釜山'} · ${place.area}`}
        title={place.name}
        lead={place.description}
      />
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            <div>
              <ImageWithFallback src={place.image} alt={place.name} ratio="4-3" label={place.name} />
              {(place.photoCredit || place.photoNote) && (
                <p className="tiny muted mt">
                  图片来源：{[place.photoCredit, place.photoNote].filter(Boolean).join(' · ')}
                </p>
              )}
            </div>
            <div className="card">
              <span className="tag tag-accent">{place.category}</span>
              <h2 className="mt-sm">{place.name}{place.nameKo && <span className="tiny muted" style={{ marginLeft: 8 }}>{place.nameKo}</span>}</h2>
              <div className="small muted" style={{ lineHeight: 1.9 }}>
                <div>📍 地址：{place.address}</div>
                <div>🚇 最近车站：{place.nearestStation || '请以地图查询为准'}</div>
                <div>🚌 交通：{place.transport || '请用 Naver Map / KakaoMap 查询实时路线'}</div>
              </div>
              <div className="chip-row mt">
                <a className="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer" href={naverMapUrl(place.naverQuery || place.name)}>Naver Map 导航</a>
                <a className="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer" href={kakaoMapUrl(place.kakaoQuery || place.name)}>KakaoMap 导航</a>
                {place.website && <a className="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer" href={place.website}>官方网站 ↗</a>}
              </div>
              <div className="chip-row mt">
                <FavoriteButton item={{ id: place.id, type: place.category, name: place.name, region: place.region === 'seoul' ? '首尔' : '釜山', area: place.area, image: place.image }} />
                <Link className="btn btn-primary btn-sm" href={href(`/plans/?add=${place.id}`)}>加入旅行计划</Link>
                <Link className="btn btn-ghost btn-sm" href={href(place.region === 'seoul' ? '/guide/seoul' : '/guide/busan')}>返回攻略</Link>
              </div>
            </div>
          </div>

          {place.details && place.details.length > 0 && (
            <div className="card mt-lg">
              <h2>地点介绍</h2>
              {place.details.map((text, i) => <p key={i} className="small muted" style={{ lineHeight: 1.9 }}>{text}</p>)}
            </div>
          )}

          {(place.tags || []).length > 0 && (
            <div className="chip-row mt">
              {(place.tags || []).map((tag) => <span key={tag} className="chip">{tag}</span>)}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
