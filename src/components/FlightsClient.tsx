'use client';

import { useEffect, useMemo, useState } from 'react';
import PageHead from '@/components/PageHead';
import { AddFlightToPlan } from '@/components/AddToPlan';
import { ORIGIN_AIRPORTS, DESTINATION_AIRPORTS, airportByCode, CABIN_CLASSES } from '@/data/airports';
import { FLIGHT_PLATFORMS, flightSearchUrl } from '@/data/platforms';
import type { FlightQuery } from '@/lib/types';
import { todayISO, addDaysISO } from '@/lib/utils';

const DEFAULT: FlightQuery = {
  from: 'YNT',
  to: 'ICN',
  tripType: 'oneway',
  departDate: todayISO(),
  returnDate: addDaysISO(todayISO(), 5),
  adults: 1,
  children: 0,
  cabin: 'economy',
};

export default function FlightsClient() {
  const [form, setForm] = useState<FlightQuery>(DEFAULT);
  const [submitted, setSubmitted] = useState<FlightQuery>(DEFAULT);
  const [sort, setSort] = useState<'name' | 'prefill'>('prefill');

  // 在客户端读取查询参数，避免静态导出时被 Suspense 回退成空壳
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const initial: FlightQuery = {
      ...DEFAULT,
      from: ORIGIN_AIRPORTS.some((a) => a.code === p.get('from')) ? p.get('from')! : DEFAULT.from,
      to: DESTINATION_AIRPORTS.some((a) => a.code === p.get('to')) ? p.get('to')! : DEFAULT.to,
      departDate: p.get('departDate') || DEFAULT.departDate,
      returnDate: p.get('returnDate') || DEFAULT.returnDate,
      tripType: p.get('returnDate') ? 'round' : 'oneway',
      adults: Math.max(1, Number(p.get('adults')) || 1),
      children: Math.max(0, Number(p.get('children')) || 0),
      cabin: p.get('cabin') || DEFAULT.cabin,
    };
    setForm(initial);
    setSubmitted(initial);
  }, []);

  const set = <K extends keyof FlightQuery>(key: K, value: FlightQuery[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const from = airportByCode(submitted.from);
  const to = airportByCode(submitted.to);

  const platforms = useMemo(() => {
    const list = [...FLIGHT_PLATFORMS];
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
    else list.sort((a, b) => (a.prefill === 'full' ? 0 : 1) - (b.prefill === 'full' ? 0 : 1));
    return list;
  }, [sort]);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.tripType === 'round' && form.returnDate < form.departDate) {
      window.alert('返程日期不能早于出发日期');
      return;
    }
    setSubmitted(form);
    document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageHead
        eyebrow="Flights · 机票比价"
        title="山东出发，飞往首尔与釜山"
        lead="填写一次查询条件，生成四个平台的搜索入口。本站不抓取平台数据、不展示虚假报价；实际航班与价格以平台页面为准。"
      />

      <section className="section">
        <div className="container with-sidebar">
          <div>
            <div className="card pad-lg">
              <div className="row-between mb-lg">
                <h2 className="h2">查询条件</h2>
                <div className="chip-row">
                  <button type="button" className={`chip ${form.tripType === 'oneway' ? 'active' : ''}`} onClick={() => set('tripType', 'oneway')}>单程</button>
                  <button type="button" className={`chip ${form.tripType === 'round' ? 'active' : ''}`} onClick={() => set('tripType', 'round')}>往返</button>
                </div>
              </div>

              <form onSubmit={search}>
                <div className="form-grid-3">
                  <div className="field">
                    <label htmlFor="from">出发机场</label>
                    <select id="from" className="select" value={form.from} onChange={(e) => set('from', e.target.value)}>
                      {ORIGIN_AIRPORTS.map((a) => <option key={a.code} value={a.code}>{a.name} {a.code}</option>)}
                    </select>
                    <span className="hint">仅支持山东三个机场</span>
                  </div>
                  <div className="field">
                    <label htmlFor="to">到达机场</label>
                    <select id="to" className="select" value={form.to} onChange={(e) => set('to', e.target.value)}>
                      <optgroup label="首尔">
                        {DESTINATION_AIRPORTS.filter((a) => a.region === 'seoul').map((a) => <option key={a.code} value={a.code}>{a.name} {a.code}</option>)}
                      </optgroup>
                      <optgroup label="釜山">
                        {DESTINATION_AIRPORTS.filter((a) => a.region === 'busan').map((a) => <option key={a.code} value={a.code}>{a.name} {a.code}</option>)}
                      </optgroup>
                    </select>
                    <span className="hint">仅支持首尔仁川 / 金浦与釜山金海</span>
                  </div>
                  <div className="field">
                    <label htmlFor="cabin">舱位等级</label>
                    <select id="cabin" className="select" value={form.cabin} onChange={(e) => set('cabin', e.target.value)}>
                      {CABIN_CLASSES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="depart">出发日期</label>
                    <input id="depart" type="date" className="input" min={todayISO()} value={form.departDate} onChange={(e) => set('departDate', e.target.value)} required />
                  </div>
                  <div className="field">
                    <label htmlFor="ret">返程日期</label>
                    <input id="ret" type="date" className="input" min={form.departDate} value={form.returnDate} onChange={(e) => set('returnDate', e.target.value)} disabled={form.tripType === 'oneway'} required={form.tripType === 'round'} />
                    <span className="hint">{form.tripType === 'oneway' ? '单程无需填写' : '往返必填'}</span>
                  </div>
                  <div className="field">
                    <label>乘客</label>
                    <div className="row">
                      <select aria-label="成人数量" className="select" value={form.adults} onChange={(e) => set('adults', Number(e.target.value))} style={{ width: 110 }}>
                        {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>成人 {n}</option>)}
                      </select>
                      <select aria-label="儿童数量" className="select" value={form.children} onChange={(e) => set('children', Number(e.target.value))} style={{ width: 110 }}>
                        {[0, 1, 2, 3, 4].map((n) => <option key={n} value={n}>儿童 {n}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="row mt-lg">
                  <button type="submit" className="btn btn-primary btn-lg">生成平台搜索入口</button>
                  <button type="button" className="btn btn-secondary" onClick={() => { setForm(DEFAULT); setSubmitted(DEFAULT); }}>重置条件</button>
                  <span className="tiny muted">修改条件后可重新搜索</span>
                </div>
              </form>
            </div>

            <div id="results" className="mt-lg">
              <div className="section-head">
                <div>
                  <h2>平台搜索入口</h2>
                  <p>
                    {from?.city} {from?.code} → {to?.city} {to?.code} · {submitted.departDate}
                    {submitted.tripType === 'round' ? ` 返回 ${submitted.returnDate}` : ' 单程'} · 成人 {submitted.adults} · 儿童 {submitted.children}
                  </p>
                </div>
                <div className="row">
                  <span className="tiny muted">排序</span>
                  <select className="select" style={{ width: 150 }} value={sort} onChange={(e) => setSort(e.target.value as 'name' | 'prefill')}>
                    <option value="prefill">预填完整度</option>
                    <option value="name">平台名称</option>
                  </select>
                </div>
              </div>

              <div className="notice notice-warn mb">
                <span>ⓘ</span>
                <div>
                  <strong>这不是实时比价。</strong>
                  以下是四个平台的搜索跳转链接，已尽力把航线、日期、人数与舱位带入。
                  本站不抓取平台数据、不显示未经验证的票价、航班号或行李政策；打开后请核对平台内条件是否合理，如未带入请手动补充。
                </div>
              </div>

              <div className="grid grid-2">
                {platforms.map((p) => {
                  const url = flightSearchUrl(p.id, submitted);
                  return (
                    <div key={p.id} className="card">
                      <div className="card-head">
                        <div className="row">
                          <span style={{ width: 12, height: 12, borderRadius: 3, background: p.color }} />
                          <h3 className="card-title">{p.name}</h3>
                        </div>
                        <span className={`tag ${p.prefill === 'full' ? 'tag-success' : 'tag-warn'}`}>
                          {p.prefill === 'full' ? '条件可带入' : '部分条件需确认'}
                        </span>
                      </div>
                      <p className="small muted" style={{ minHeight: 40 }}>{p.note}</p>
                      <div className="tiny muted" style={{ wordBreak: 'break-all', margin: '10px 0' }}>{url}</div>
                      <div className="card-footer row">
                        <a className="btn btn-primary btn-sm" href={url} target="_blank" rel="noopener noreferrer">去平台搜索 ↗</a>
                        <AddFlightToPlan query={submitted} platform={p.name} />
                        <a className="btn btn-ghost btn-sm" href={p.homepage} target="_blank" rel="noopener noreferrer">官网</a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="sidebar">
            <div className="card">
              <h3 className="h3 mb">比价说明</h3>
              <ol className="small muted" style={{ paddingLeft: 18, listStyle: 'decimal' }}>
                <li style={{ marginBottom: 8 }}>同一条件分别打开四个平台，查看含税总价。</li>
                <li style={{ marginBottom: 8 }}>核对是否直飞、行李额度和退改规则。</li>
                <li>若找到合适航班，用「加入旅行计划」手动记录实际信息。</li>
              </ol>
            </div>
            <div className="card">
              <h3 className="h3 mb">出发机场</h3>
              {ORIGIN_AIRPORTS.map((a) => (
                <div key={a.code} className="small muted" style={{ padding: '5px 0' }}>
                  <strong className="bold">{a.code}</strong> {a.name}
                </div>
              ))}
            </div>
            <div className="card">
              <h3 className="h3 mb">到达机场</h3>
              {DESTINATION_AIRPORTS.map((a) => (
                <div key={a.code} className="small muted" style={{ padding: '5px 0' }}>
                  <strong className="bold">{a.code}</strong> {a.name}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
