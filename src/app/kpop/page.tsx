'use client';

import { useMemo, useState } from 'react';
import PageHead from '@/components/PageHead';
import { KPOP_CHANNELS, KPOP_EVENTS, KPOP_GUIDES, KPOP_NOTICE } from '@/data/importedContent';
import { kakaoMapUrl, naverMapUrl } from '@/data/platforms';

export default function KpopPage() {
  const [channelType, setChannelType] = useState('全部');
  const [eventType, setEventType] = useState('全部');

  const channelTypes = useMemo(
    () => ['全部', ...Array.from(new Set(KPOP_CHANNELS.map((c) => c.category)))],
    []
  );
  const channels = KPOP_CHANNELS.filter((c) => channelType === '全部' || c.category === channelType);
  const events = KPOP_EVENTS.filter((e) => eventType === '全部' || e.activityType === eventType);

  return (
    <>
      <PageHead
        eyebrow="K-pop · 追星指南"
        title="韩国追星实用指南"
        lead="整理专辑店、官方周边、快闪、签售、音乐节目与演唱会的可核实渠道。活动日期与场次以官方公告为准，本站不虚构演出信息。"
      />
      <section className="section">
        <div className="container">
          <div className="notice notice-warn mb-lg"><span>ⓘ</span><span>{KPOP_NOTICE.join(' ')}</span></div>

          <div className="section-head"><div><h2 className="h2">专题指南</h2><p className="small muted mt-sm">按主题梳理渠道与注意事项</p></div></div>
          <div className="grid grid-3">
            {KPOP_GUIDES.map((g) => (
              <div key={g.id} className="card">
                <h3 className="h3">{g.title}</h3>
                <p className="small muted mt-sm" style={{ lineHeight: 1.8 }}>{g.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <div><h2 className="h2">渠道与平台</h2><p className="small muted mt-sm">区分官方渠道与粉丝自发渠道</p></div>
          </div>
          <div className="chip-row mb">
            {channelTypes.map((t) => (
              <button key={t} className={`chip ${channelType === t ? 'active' : ''}`} onClick={() => setChannelType(t)}>{t}</button>
            ))}
          </div>
          <div className="grid grid-3">
            {channels.map((c) => (
              <div key={c.id} className="card">
                <div className="row-between">
                  <span className={`tag ${c.official ? 'tag-accent' : 'tag-info'}`}>{c.official ? '官方渠道' : '粉丝/第三方'}</span>
                  <span className="tiny muted">{c.category}</span>
                </div>
                <h3 className="h3 mt-sm">{c.name}</h3>
                <p className="small muted mt-sm" style={{ lineHeight: 1.8 }}>{c.description}</p>
                <a className="btn btn-secondary btn-sm mt" href={c.url} target="_blank" rel="noopener noreferrer">访问官网 ↗</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div><h2 className="h2">周期性活动入口</h2><p className="small muted mt-sm">不预设具体场次，请按官方公告核对日期与地点</p></div>
          </div>
          <div className="chip-row mb">
            <button className={`chip ${eventType === '全部' ? 'active' : ''}`} onClick={() => setEventType('全部')}>全部</button>
            <button className={`chip ${eventType === 'official' ? 'active' : ''}`} onClick={() => setEventType('official')}>官方活动</button>
            <button className={`chip ${eventType === 'fan' ? 'active' : ''}`} onClick={() => setEventType('fan')}>粉丝自发</button>
          </div>
          <div className="grid grid-2">
            {events.map((e) => (
              <div key={e.id} className="card">
                <div className="row-between">
                  <span className="tag tag-accent">{e.category}</span>
                  <span className="tiny muted">{e.city} · {e.activityType === 'official' ? '官方' : '粉丝自发'}</span>
                </div>
                <h3 className="h3 mt-sm">{e.name}</h3>
                <div className="small muted mt-sm" style={{ lineHeight: 1.8 }}>
                  <div>👤 艺人/对象：{e.artist}</div>
                  <div>📍 地点：{e.venue}</div>
                  <div>🗓 页面周期：{e.startDate} — {e.endDate}</div>
                  <div>🎟 参与方式：{e.bookingMethod}</div>
                </div>
                <div className="notice notice-warn mt-sm"><span>ⓘ</span><span>{e.verification}；{e.officialAnnouncement}</span></div>
                <div className="card-footer row">
                  <a className="btn btn-secondary btn-sm" href={naverMapUrl(e.mapQuery)} target="_blank" rel="noopener noreferrer">Naver 地图</a>
                  <a className="btn btn-secondary btn-sm" href={kakaoMapUrl(e.mapQuery)} target="_blank" rel="noopener noreferrer">Kakao 地图</a>
                  <a className="btn btn-ghost btn-sm" href={e.officialUrl} target="_blank" rel="noopener noreferrer">官方入口 ↗</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
