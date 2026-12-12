'use client';

import { useEffect, useMemo, useState } from 'react';
import PageHead from '@/components/PageHead';
import ImageWithFallback from '@/components/ImageWithFallback';
import FavoriteButton from '@/components/FavoriteButton';
import { AddHotelToPlan } from '@/components/AddToPlan';
import { HOTEL_PLATFORMS, hotelSearchUrl, naverMapUrl, kakaoMapUrl } from '@/data/platforms';
import { AREA_GUIDES, areasByRegion } from '@/data/areas';
import type { HotelQuery, Region } from '@/lib/types';
import { todayISO, addDaysISO, uid, parseAmount, formatMoney, copyText } from '@/lib/utils';
import { useApp } from '@/lib/store';

interface Candidate {
  id: string;
  name: string;
  area: string;
  address: string;
  image: string;
  nightly: string;
  total: string;
  taxes: string;
  roomType: string;
  bedType: string;
  maxGuests: number;
  breakfast: string;
  freeCancel: boolean;
  station: string;
  walk: string;
  platform: string;
  bookingUrl: string;
  note: string;
}

const blankCandidate = (): Candidate => ({
  id: '', name: '', area: '', address: '', image: '', nightly: '', total: '', taxes: '',
  roomType: '', bedType: '', maxGuests: 2, breakfast: '未确认', freeCancel: false,
  station: '', walk: '', platform: '', bookingUrl: '', note: '',
});

const COMPARE_KEY = 'seoul:hotel-compare:v1';

export default function HotelsClient() {
  const { notify } = useApp();
  const [query, setQuery] = useState<HotelQuery>({
    city: 'seoul', area: '', checkIn: todayISO(), checkOut: addDaysISO(todayISO(), 3),
    guests: 2, rooms: 1, roomType: '不限', accommodationType: '不限', budgetMin: '', budgetMax: '',
  });
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [draft, setDraft] = useState<Candidate>(blankCandidate());
  const [showForm, setShowForm] = useState(false);
  const [sort, setSort] = useState<'total' | 'name'>('total');
  const [areaCity, setAreaCity] = useState<Region>('seoul');

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COMPARE_KEY);
      if (raw) setCandidates(JSON.parse(raw) as Candidate[]);
    } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    try { window.localStorage.setItem(COMPARE_KEY, JSON.stringify(candidates)); } catch { /* ignore */ }
  }, [candidates]);

  const set = <K extends keyof HotelQuery>(key: K, value: HotelQuery[K]) =>
    setQuery((prev) => ({ ...prev, [key]: value }));

  const nights = useMemo(() => {
    const a = new Date(`${query.checkIn}T00:00:00`).getTime();
    const b = new Date(`${query.checkOut}T00:00:00`).getTime();
    return Math.max(1, Math.round((b - a) / 86400000));
  }, [query.checkIn, query.checkOut]);

  const sorted = useMemo(() => {
    const list = [...candidates];
    if (sort === 'total') list.sort((a, b) => parseAmount(a.total) - parseAmount(b.total));
    else list.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
    return list;
  }, [candidates, sort]);

  const lowest = sorted.length ? Math.min(...sorted.map((c) => parseAmount(c.total)).filter((n) => n > 0)) : 0;
  const areas = areasByRegion(areaCity);

  function addCandidate() {
    if (!draft.name.trim()) { notify('请先填写酒店名称'); return; }
    setCandidates((prev) => [...prev, { ...draft, id: uid('hotel-cand') }]);
    setDraft(blankCandidate());
    setShowForm(false);
    notify('已加入候选住宿');
  }

  return (
    <>
      <PageHead
        eyebrow="Hotels · 住宿比价"
        title="首尔与釜山住宿，先比总价"
        lead="填写一次条件打开七个平台搜索。候选住宿比较以整个入住期间的总价优先，税费、取消政策与到站距离都可记录。"
      />

      <section className="section">
        <div className="container with-sidebar">
          <div>
            <div className="card pad-lg">
              <h2 className="h2 mb-lg">住宿搜索条件</h2>
              <div className="form-grid-3">
                <div className="field">
                  <label>入住城市</label>
                  <select className="select" value={query.city} onChange={(e) => { set('city', e.target.value as Region); set('area', ''); }}>
                    <option value="seoul">首尔</option>
                    <option value="busan">釜山</option>
                  </select>
                </div>
                <div className="field">
                  <label>入住区域</label>
                  <select className="select" value={query.area} onChange={(e) => set('area', e.target.value)}>
                    <option value="">不限区域</option>
                    {areasByRegion(query.city).map((a) => <option key={a.id} value={a.name}>{a.name}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>住宿类型</label>
                  <select className="select" value={query.accommodationType} onChange={(e) => set('accommodationType', e.target.value as HotelQuery['accommodationType'])}>
                    <option value="不限">不限</option><option value="酒店">酒店</option><option value="民宿">民宿</option>
                  </select>
                </div>
                <div className="field"><label>入住日期</label><input type="date" className="input" value={query.checkIn} min={todayISO()} onChange={(e) => set('checkIn', e.target.value)} /></div>
                <div className="field"><label>退房日期</label><input type="date" className="input" value={query.checkOut} min={query.checkIn} onChange={(e) => set('checkOut', e.target.value)} /></div>
                <div className="field"><label>入住人数 / 房间数</label>
                  <div className="row">
                    <select className="select" style={{ width: 120 }} aria-label="入住人数" value={query.guests} onChange={(e) => set('guests', Number(e.target.value))}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} 人</option>)}</select>
                    <select className="select" style={{ width: 120 }} aria-label="房间数" value={query.rooms} onChange={(e) => set('rooms', Number(e.target.value))}>{[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} 间</option>)}</select>
                  </div>
                </div>
                <div className="field"><label>房型偏好</label>
                  <select className="select" value={query.roomType} onChange={(e) => set('roomType', e.target.value)}>
                    <option>不限</option><option>双床房</option><option>大床房</option><option>家庭房</option><option>韩屋房</option>
                  </select>
                </div>
                <div className="field"><label>预算下限（¥ / 晚）</label><input className="input" inputMode="numeric" value={query.budgetMin} onChange={(e) => set('budgetMin', e.target.value)} placeholder="可留空" /></div>
                <div className="field"><label>预算上限（¥ / 晚）</label><input className="input" inputMode="numeric" value={query.budgetMax} onChange={(e) => set('budgetMax', e.target.value)} placeholder="可留空" /></div>
              </div>
              <div className="notice mt">
                <span>ⓘ</span><div>共 {nights} 晚。预算范围仅用于你自己在平台内筛选，本站不提供实时房价，也不会按预算伪造结果。</div>
              </div>
            </div>

            <div className="mt-lg">
              <div className="section-head">
                <div><h2>平台搜索入口</h2><p>{query.city === 'seoul' ? '首尔' : '釜山'}{query.area ? ` · ${query.area}` : ''} · {query.checkIn} → {query.checkOut} · {nights} 晚</p></div>
              </div>
              <div className="grid grid-3 keep-2">
                {HOTEL_PLATFORMS.map((p) => (
                  <div key={p.id} className="card">
                    <div className="card-head">
                      <div className="row"><span style={{ width: 12, height: 12, borderRadius: 3, background: p.color }} /><h3 className="card-title">{p.name}</h3></div>
                      <span className={`tag ${p.prefill === 'full' ? 'tag-success' : 'tag-warn'}`}>{p.prefill === 'full' ? '条件可带入' : '部分需确认'}</span>
                    </div>
                    <p className="small muted" style={{ minHeight: 36 }}>{p.note}</p>
                    <div className="card-footer row">
                      <a className="btn btn-primary btn-sm" href={hotelSearchUrl(p.id, query)} target="_blank" rel="noopener noreferrer">去搜索 ↗</a>
                      <a className="btn btn-ghost btn-sm" href={p.homepage} target="_blank" rel="noopener noreferrer">官网</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="compare" className="mt-lg">
              <div className="section-head">
                <div>
                  <h2>候选住宿比较</h2>
                  <p>手动录入你在平台看到的真实信息，按入住总价排序；不会用示例价格冒充报价。</p>
                </div>
                <div className="row">
                  <select className="select" style={{ width: 140 }} value={sort} onChange={(e) => setSort(e.target.value as 'total' | 'name')}>
                    <option value="total">按入住总价</option><option value="name">按名称</option>
                  </select>
                  <button className="btn btn-primary btn-sm" onClick={() => setShowForm((v) => !v)}>{showForm ? '收起表单' : '+ 添加候选'}</button>
                </div>
              </div>

              {showForm && (
                <div className="card pad-lg mb">
                  <h3 className="h3 mb">录入候选住宿</h3>
                  <div className="form-grid-3">
                    <div className="field"><label>酒店名称 *</label><input className="input" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></div>
                    <div className="field"><label>所在区域</label><input className="input" value={draft.area} onChange={(e) => setDraft({ ...draft, area: e.target.value })} placeholder="如 明洞" /></div>
                    <div className="field"><label>地址</label><input className="input" value={draft.address} onChange={(e) => setDraft({ ...draft, address: e.target.value })} /></div>
                    <div className="field"><label>图片链接（可选）</label><input className="input" value={draft.image} onChange={(e) => setDraft({ ...draft, image: e.target.value })} placeholder="留空则显示占位" /></div>
                    <div className="field"><label>每晚价格（¥）</label><input className="input" inputMode="numeric" value={draft.nightly} onChange={(e) => setDraft({ ...draft, nightly: e.target.value })} /></div>
                    <div className="field"><label>入住总价（¥）*</label><input className="input" inputMode="numeric" value={draft.total} onChange={(e) => setDraft({ ...draft, total: e.target.value })} /></div>
                    <div className="field"><label>税费 / 服务费（¥）</label><input className="input" inputMode="numeric" value={draft.taxes} onChange={(e) => setDraft({ ...draft, taxes: e.target.value })} /></div>
                    <div className="field"><label>房型</label><input className="input" value={draft.roomType} onChange={(e) => setDraft({ ...draft, roomType: e.target.value })} /></div>
                    <div className="field"><label>床型</label><input className="input" value={draft.bedType} onChange={(e) => setDraft({ ...draft, bedType: e.target.value })} /></div>
                    <div className="field"><label>可入住人数</label><input className="input" type="number" min={1} value={draft.maxGuests} onChange={(e) => setDraft({ ...draft, maxGuests: Number(e.target.value) })} /></div>
                    <div className="field"><label>早餐</label><input className="input" value={draft.breakfast} onChange={(e) => setDraft({ ...draft, breakfast: e.target.value })} placeholder="含早 / 不含早 / 未确认" /></div>
                    <div className="field"><label>最近地铁站</label><input className="input" value={draft.station} onChange={(e) => setDraft({ ...draft, station: e.target.value })} /></div>
                    <div className="field"><label>步行距离</label><input className="input" value={draft.walk} onChange={(e) => setDraft({ ...draft, walk: e.target.value })} placeholder="如 约 5 分钟" /></div>
                    <div className="field"><label>预订平台</label><input className="input" value={draft.platform} onChange={(e) => setDraft({ ...draft, platform: e.target.value })} /></div>
                    <div className="field"><label>预订链接</label><input className="input" value={draft.bookingUrl} onChange={(e) => setDraft({ ...draft, bookingUrl: e.target.value })} /></div>
                    <div className="field" style={{ alignSelf: 'end' }}>
                      <label className="checkbox-line"><input type="checkbox" checked={draft.freeCancel} onChange={(e) => setDraft({ ...draft, freeCancel: e.target.checked })} />免费取消</label>
                    </div>
                    <div className="field" style={{ gridColumn: '1 / -1' }}><label>备注</label><textarea className="textarea" value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} /></div>
                  </div>
                  <div className="row mt"><button className="btn btn-primary" onClick={addCandidate}>保存候选</button><button className="btn btn-secondary" onClick={() => setDraft(blankCandidate())}>清空</button></div>
                </div>
              )}

              {candidates.length === 0 ? (
                <div className="empty"><h3>还没有候选住宿</h3><p>打开上方平台搜索后，把你看中的酒店真实信息录入这里，就能按总价比较。</p></div>
              ) : (
                <div className="grid grid-2">
                  {sorted.map((c) => {
                    const total = parseAmount(c.total);
                    const isLowest = total > 0 && total === lowest;
                    const mapQuery = c.address || `${c.name} ${c.area}`;
                    return (
                      <div key={c.id} className="card">
                        <div className="row" style={{ alignItems: 'flex-start', gap: 14 }}>
                          <div style={{ width: 96, flexShrink: 0 }}>
                            <ImageWithFallback src={c.image || undefined} alt={c.name} ratio="1-1" glyph="⌂" label={c.name} />
                          </div>
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div className="row-between">
                              <h3 className="h3">{c.name}</h3>
                              {isLowest && <span className="tag tag-success">总价较低</span>}
                            </div>
                            <div className="small muted mt-sm">{c.area} · {c.address || '地址待补充'}</div>
                            <div className="row mt-sm" style={{ gap: 6 }}>
                              <span className="tag">{c.roomType || '房型待补'}</span>
                              <span className="tag">{c.bedType || '床型待补'}</span>
                              <span className="tag">{c.maxGuests} 人</span>
                              {c.freeCancel && <span className="tag tag-success">免费取消</span>}
                            </div>
                          </div>
                        </div>
                        <div className="row-between mt" style={{ alignItems: 'flex-end' }}>
                          <div>
                            <div className="tiny muted">入住总价（{nights} 晚）</div>
                            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent)' }}>{formatMoney(total)}</div>
                            <div className="tiny muted">
                              每晚 {parseAmount(c.nightly) ? formatMoney(parseAmount(c.nightly)) : '—'}
                              {total > 0 && ` · 折算 ${formatMoney(Math.round(total / nights))}/晚`}
                            </div>
                          </div>
                          <div className="right tiny muted">
                            <div>税费服务费：{parseAmount(c.taxes) ? formatMoney(parseAmount(c.taxes)) : '未确认'}</div>
                            <div>早餐：{c.breakfast}</div>
                          </div>
                        </div>
                        <div className="small muted mt-sm">
                          🚇 {c.station || '站点待补充'} {c.walk ? `· 步行 ${c.walk}` : ''}
                        </div>
                        {c.note && <p className="small muted mt-sm">{c.note}</p>}
                        <div className="card-footer row">
                          {c.bookingUrl && <a className="btn btn-secondary btn-sm" href={c.bookingUrl} target="_blank" rel="noopener noreferrer">预订页面 ↗</a>}
                          <a className="btn btn-secondary btn-sm" href={naverMapUrl(mapQuery)} target="_blank" rel="noopener noreferrer">Naver 地图</a>
                          <a className="btn btn-secondary btn-sm" href={kakaoMapUrl(mapQuery)} target="_blank" rel="noopener noreferrer">Kakao 地图</a>
                          <FavoriteButton compact item={{ id: `hotel-${c.id}`, type: '酒店', name: c.name, region: query.city === 'seoul' ? '首尔' : '釜山', area: c.area, image: c.image || undefined }} />
                          <AddHotelToPlan query={query} hotelName={c.name} hotelAddress={c.address} price={String(total)} />
                          <button className="btn btn-ghost btn-sm" onClick={async () => { const ok = await copyText(c.address); notify(ok ? '地址已复制' : '复制失败，请手动选择'); }}>复制地址</button>
                          <button className="btn btn-danger btn-sm" onClick={() => { setCandidates((prev) => prev.filter((x) => x.id !== c.id)); notify('已移除候选'); }}>删除</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div id="areas" className="mt-lg">
              <div className="section-head">
                <div><h2>住宿区域指南</h2><p>交通便利、购物便利、周边设施与住宿特点，帮你判断哪里适合自己。</p></div>
              </div>
              <div className="chip-row mb">
                <button className={`chip ${areaCity === 'seoul' ? 'active' : ''}`} onClick={() => setAreaCity('seoul')}>首尔</button>
                <button className={`chip ${areaCity === 'busan' ? 'active' : ''}`} onClick={() => setAreaCity('busan')}>釜山</button>
              </div>
              <div className="table-wrap">
                <table className="data">
                  <thead><tr><th>区域</th><th>交通</th><th>购物</th><th>周边设施</th><th>住宿特点</th></tr></thead>
                  <tbody>
                    {areas.map((a) => (
                      <tr key={a.id}>
                        <td><strong>{a.name}</strong><div className="tiny muted">{a.nameKo}</div></td>
                        <td>{a.transport}</td><td>{a.shopping}</td><td>{a.surroundings}</td><td>{a.stayFeature}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="row mt" style={{ gap: 8 }}>
                {areas.map((a) => <span key={a.id} className="tag">{a.name}：{a.suitableFor.join(' / ')}</span>)}
              </div>
            </div>
          </div>

          <aside className="sidebar">
            <div className="card">
              <h3 className="h3 mb">为什么先看总价</h3>
              <p className="small muted">每晚价格不含税费与服务费时容易低估预算。本站比较时优先展示整个入住期间的总价，并允许记录附加费用与取消政策。</p>
            </div>
            <div className="card">
              <h3 className="h3 mb">不要在平台间重复输入</h3>
              <p className="small muted">上方条件会自动带入七个平台的搜索链接。若某平台未带入区域或房型，请在平台内补充。</p>
            </div>
            <div className="card">
              <h3 className="h3 mb">收藏与计划</h3>
              <p className="small muted">候选住宿可收藏，也可把实际订单信息加入旅行计划，和机票、行程、预算放在一起。</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
