'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import { useApp } from '@/lib/store';
import type {
  ItineraryItem, Expense, ExpenseCategory, ShoppingItem, TravelPlan,
} from '@/lib/types';
import { EXPENSE_CATEGORIES, defaultPackingList, EMERGENCY_CONTACTS } from '@/data/checklist';
import { airportByCode } from '@/data/airports';
import { kakaoMapUrl, naverMapUrl } from '@/data/platforms';
import {
  dateRange, daysUntil, formatDateCN, formatMoney, uid, parseAmount, copyText, href, fullHref,
} from '@/lib/utils';

const TABS = ['总览', '每日行程', '预算', '购物清单', '出行清单', '想法记录', '分享与备份'] as const;
type Tab = (typeof TABS)[number];

const FX_KEY = 'seoul:fx-rate:v1';
interface Fx { rate: string; source: string; updatedAt: string; }

function SectionTitle({ title, desc, right }: { title: string; desc?: string; right?: React.ReactNode }) {
  return (
    <div className="section-head">
      <div><h2 className="h2">{title}</h2>{desc && <p className="small muted mt-sm">{desc}</p>}</div>
      {right}
    </div>
  );
}

export default function PlanClient() {
  const {
    plans, ready, updatePlan, deletePlan, author, setAuthor,
    addIdea, syncEnabled, lastSyncError, syncPlanNow, buildShareUrl, notify,
  } = useApp();

  const [id, setId] = useState('');
  const [addParam, setAddParam] = useState<string | null>(null);
  const plan = plans.find((p) => p.id === id);
  const [tab, setTab] = useState<Tab>('总览');
  const [fx, setFx] = useState<Fx>({ rate: '', source: '', updatedAt: '' });
  const [newDate, setNewDate] = useState('');
  const [idea, setIdea] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setId(p.get('id') || '');
    setAddParam(p.get('add'));
    const t = p.get('tab') as Tab | null;
    if (t && TABS.includes(t)) setTab(t);
  }, []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(FX_KEY);
      if (raw) setFx(JSON.parse(raw) as Fx);
    } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    try { window.localStorage.setItem(FX_KEY, JSON.stringify(fx)); } catch { /* ignore */ }
  }, [fx]);

  const dates = useMemo(() => (plan ? dateRange(plan.departDate, plan.returnDate) : []), [plan]);
  const countdown = plan ? daysUntil(plan.departDate) : null;

  const totals = useMemo(() => {
    if (!plan) return { spent: 0, spentCny: 0, remaining: 0, shared: 0, personal: 0, byCategory: {} as Record<string, number>, owed: [] as { person: string; amount: number }[] };
    const rate = Number(fx.rate) || 0;
    const toCny = (e: Expense) => e.currency === 'CNY' ? e.amount : (rate > 0 ? e.amount / rate : 0);
    const spentCny = plan.expenses.reduce((s, e) => s + toCny(e), 0);
    const shared = plan.expenses.filter((e) => e.shared).reduce((s, e) => s + toCny(e), 0);
    const personal = spentCny - shared;
    const byCategory: Record<string, number> = {};
    plan.expenses.forEach((e) => { byCategory[e.category] = (byCategory[e.category] || 0) + toCny(e); });
    const net: Record<string, number> = {};
    plan.expenses.forEach((e) => {
      const amt = toCny(e);
      const payer = e.payer || '未填写';
      if (e.shared && /aa|均摊|平分/i.test(e.splitWith || '')) {
        const others = plan.travelers.filter((t) => t !== payer);
        const each = amt / (others.length + 1);
        net[payer] = (net[payer] || 0) + (amt - each);
        others.forEach((t) => { net[t] = (net[t] || 0) - each; });
      } else {
        net[payer] = (net[payer] || 0) + amt;
      }
    });
    return {
      spent: spentCny,
      spentCny,
      remaining: plan.budget - spentCny,
      shared, personal, byCategory,
      owed: Object.entries(net).map(([person, amount]) => ({ person, amount })),
    };
  }, [plan, fx.rate]);

  const prepProgress = useMemo(() => {
    if (!plan) return 0;
    if (!plan.packing.length) return 0;
    return Math.round((plan.packing.filter((p) => p.checked).length / plan.packing.length) * 100);
  }, [plan]);

  useEffect(() => {
    if (!plan || !ready || !addParam) return;
    // 从 URL 带入地点：作为当天行程草稿预填，用户确认后保存
    import('@/data/places').then(({ placeById }) => {
      const place = placeById(addParam);
      if (!place) return;
      setNewDate(plan.departDate);
      setTab('每日行程');
      window.setTimeout(() => {
        const el = document.getElementById('itinerary-form');
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      sessionStorage.setItem('seoul:itinerary-prefill', JSON.stringify({
        title: place.name, address: place.address, mapQuery: place.naverQuery || place.name,
        category: place.category, date: plan.departDate,
      }));
      notify(`已带入「${place.name}」，请在表单中确认保存`);
    });
  }, [plan, ready, addParam, notify]);

  if (!ready) return <div className="container section"><div className="card">正在载入计划…</div></div>;

  if (!plan) {
    return (
      <>
        <PageHead eyebrow="Travel Plan" title="未找到这份计划" lead="链接可能已失效，或计划保存在另一台设备上。" />
        <section className="section"><div className="container">
          <div className="empty"><h3>没有找到计划</h3><p>请检查链接，或返回计划列表。</p><Link className="btn btn-primary mt" href={href('/plans')}>返回计划列表</Link></div>
        </div></section>
      </>
    );
  }

  const update = (fn: (p: TravelPlan) => TravelPlan) => updatePlan(plan.id, fn);

  function exportJson() {
    const current = plan!;
    const blob = new Blob([JSON.stringify(current, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${current.title}-备份.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    notify('已导出 JSON 备份');
  }

  function exportCsv() {
    const current = plan!;
    const rows = [
      ['类型', '日期', '名称/类别', '金额', '币种', '付款人', '备注'],
      ...current.expenses.map((e) => ['支出', e.date, e.category, String(e.amount), e.currency, e.payer, e.note]),
      ...current.itinerary.map((i) => ['行程', i.date, i.title, String(i.estimatedCost), 'CNY', '', i.note]),
      ...current.flights.map((f) => ['机票', f.date, `${f.from}-${f.to} ${f.flightNo}`, String(f.price), f.currency, '', f.note]),
      ...current.hotels.map((h) => ['住宿', h.checkIn, h.name, String(h.price), h.currency, '', h.note]),
    ];
    const csv = '\uFEFF' + rows.map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${current.title}-明细.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
    notify('已导出 CSV 明细');
  }

  async function restoreJson(file: File) {
    try {
      const data = JSON.parse(await file.text()) as TravelPlan;
      if (!data.id || !Array.isArray(data.itinerary)) throw new Error('格式不符');
      update(() => ({ ...data, id: plan!.id, updatedAt: new Date().toISOString() }));
      notify('备份已恢复');
    } catch { notify('文件格式不正确，恢复失败'); }
  }

  return (
    <>
      <PageHead
        eyebrow="Travel Plan · 计划详情"
        title={plan.title}
        lead={`${formatDateCN(plan.departDate)} → ${formatDateCN(plan.returnDate)} · ${airportByCode(plan.origin)?.name || plan.origin} → ${plan.destination === 'seoul' ? '首尔' : '釜山'}`}
      />

      <div className="container" style={{ paddingTop: 24 }}>
        <div className="tabs" role="tablist">
          {TABS.map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t}
              className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        {/* ============ 总览 ============ */}
        {tab === '总览' && (
          <div className="stack-lg">
            <div className="stat-grid">
              <div className="stat"><div className="label">距离出发</div><div className="value accent">{countdown !== null && countdown >= 0 ? `${countdown} 天` : '已出发'}</div></div>
              <div className="stat"><div className="label">预计预算</div><div className="value">{formatMoney(plan.budget)}</div></div>
              <div className="stat"><div className="label">已记录花费</div><div className="value danger">{formatMoney(totals.spentCny)}</div></div>
              <div className="stat"><div className="label">行前准备</div><div className="value success">{prepProgress}%</div></div>
            </div>

            <div className="card">
              <div className="row-between">
                <div><h3 className="h3">旅行准备进度</h3><p className="small muted mt-sm">按出行清单勾选统计</p></div>
                <span className="bold">{prepProgress}%</span>
              </div>
              <div className="progress mt"><i style={{ width: `${prepProgress}%` }} /></div>
              <div className="row mt" style={{ gap: 8 }}>
                <span className="tag">行程 {plan.itinerary.length} 项</span>
                <span className="tag">机票 {plan.flights.length} 条</span>
                <span className="tag">住宿 {plan.hotels.length} 条</span>
                <span className="tag">购物清单 {plan.shopping.filter((s) => s.purchased).length}/{plan.shopping.length}</span>
              </div>
            </div>

            <div className="grid grid-2">
              <div className="card">
                <h3 className="h3 mb">机票状态</h3>
                {plan.flights.length === 0 ? (
                  <p className="small muted">尚未记录航班。<Link className="text-link" href={href('/flights')}> 去查询 →</Link></p>
                ) : plan.flights.map((f) => (
                  <div key={f.id} className="card card-flat mb" style={{ padding: 12 }}>
                    <div className="row-between"><strong>{f.airline} {f.flightNo}</strong><span className="tag tag-success">已记录</span></div>
                    <div className="small muted mt-sm">{f.from} → {f.to} · {formatDateCN(f.date)} {f.departTime}–{f.arriveTime}</div>
                    <div className="small mt-sm">{formatMoney(f.price, f.currency)} · {f.platform}</div>
                    <button className="btn btn-danger btn-sm mt-sm" onClick={() => update((p) => ({ ...p, flights: p.flights.filter((x) => x.id !== f.id) }))}>删除</button>
                  </div>
                ))}
              </div>
              <div className="card">
                <h3 className="h3 mb">住宿状态</h3>
                {plan.hotels.length === 0 ? (
                  <p className="small muted">尚未记录住宿。<Link className="text-link" href={href('/hotels')}> 去查询 →</Link></p>
                ) : plan.hotels.map((h) => (
                  <div key={h.id} className="card card-flat mb" style={{ padding: 12 }}>
                    <div className="row-between"><strong>{h.name}</strong><span className="tag tag-success">已记录</span></div>
                    <div className="small muted mt-sm">{h.checkIn} → {h.checkOut} · {h.roomType}</div>
                    <div className="small mt-sm">{formatMoney(h.price, h.currency)} · {h.platform} {h.bookingUrl && <a className="text-link" href={h.bookingUrl} target="_blank" rel="noopener noreferrer">订单 ↗</a>}</div>
                    <button className="btn btn-danger btn-sm mt-sm" onClick={() => update((p) => ({ ...p, hotels: p.hotels.filter((x) => x.id !== h.id) }))}>删除</button>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="h3 mb">每日行程速览</h3>
              {dates.length === 0 ? <p className="small muted">请先设置有效的出发与返回日期。</p> : dates.map((d, i) => {
                const items = plan.itinerary.filter((x) => x.date === d).sort((a, b) => a.order - b.order || a.startTime.localeCompare(b.startTime));
                return (
                  <div key={d} className="row-between" style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                    <div><strong>DAY {i + 1} · {formatDateCN(d)}</strong><div className="small muted">{items.length ? items.map((x) => x.title).join(' → ') : '暂无安排'}</div></div>
                    <button className="btn btn-secondary btn-sm" onClick={() => { setTab('每日行程'); setNewDate(d); }}>安排这天</button>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-2">
              <div className="card">
                <h3 className="h3 mb">收藏地点</h3>
                <p className="small muted">收藏的景点与店铺会出现在首页导航的「收藏夹」，可在那里加入计划。</p>
                <Link className="text-link mt" style={{ display: 'inline-block' }} href={href('/favorites')}>打开收藏夹 →</Link>
              </div>
              <div className="card">
                <h3 className="h3 mb">紧急联系方式</h3>
                {EMERGENCY_CONTACTS.map((c) => <div key={c.name} className="small" style={{ padding: '4px 0' }}><strong>{c.name}</strong> {c.number} <span className="muted">· {c.note}</span></div>)}
              </div>
            </div>
          </div>
        )}

        {/* ============ 每日行程 ============ */}
        {tab === '每日行程' && <ItineraryTab plan={plan} dates={dates} newDate={newDate} setNewDate={setNewDate} update={update} notify={notify} />}

        {/* ============ 预算 ============ */}
        {tab === '预算' && (
          <BudgetTab
            plan={plan} fx={fx} setFx={setFx} totals={totals} update={update}
            author={author} notify={notify}
          />
        )}

        {/* ============ 购物清单 ============ */}
        {tab === '购物清单' && (
          <div className="stack-lg">
            <div className="card">
              <SectionTitle title="购物清单" desc="记录想买的东西、参考价格与购买状态；参考价格由你填写，不代表实时售价。" />
              <div className="form-grid-4">
                <div className="field"><label>商品名称</label><input id="shop-name" className="input" placeholder="如 防晒霜" /></div>
                <div className="field"><label>品牌</label><input id="shop-brand" className="input" placeholder="如 Olive Young" /></div>
                <div className="field"><label>参考价格</label><input id="shop-price" className="input" placeholder="如 ₩18,000" /></div>
                <div className="field"><label>数量</label><input id="shop-qty" className="input" type="number" min={1} defaultValue={1} /></div>
              </div>
              <div className="row mt">
                <button className="btn btn-primary" onClick={() => {
                  const name = (document.getElementById('shop-name') as HTMLInputElement)?.value;
                  if (!name?.trim()) { notify('请填写商品名称'); return; }
                  const item: ShoppingItem = {
                    id: uid('shop'), name,
                    brand: (document.getElementById('shop-brand') as HTMLInputElement)?.value || '',
                    referencePrice: (document.getElementById('shop-price') as HTMLInputElement)?.value || '',
                    quantity: Number((document.getElementById('shop-qty') as HTMLInputElement)?.value) || 1,
                    purchased: false, note: '',
                  };
                  update((p) => ({ ...p, shopping: [item, ...p.shopping] }));
                  notify('已加入购物清单');
                  ['shop-name', 'shop-brand', 'shop-price'].forEach((x) => { const el = document.getElementById(x) as HTMLInputElement; if (el) el.value = ''; });
                }}>添加商品</button>
              </div>
            </div>

            {plan.shopping.length === 0 ? <div className="empty"><h3>清单是空的</h3><p>把想买的商品先记下来，购物时逐项勾选。</p></div> : (
              <div className="table-wrap"><table className="data">
                <thead><tr><th>状态</th><th>商品</th><th>品牌</th><th>参考价格</th><th>数量</th><th>备注</th><th>操作</th></tr></thead>
                <tbody>
                  {plan.shopping.map((s) => (
                    <tr key={s.id}>
                      <td><input type="checkbox" checked={s.purchased} onChange={() => update((p) => ({ ...p, shopping: p.shopping.map((x) => x.id === s.id ? { ...x, purchased: !x.purchased } : x) }))} /></td>
                      <td className={s.purchased ? 'muted' : ''} style={{ textDecoration: s.purchased ? 'line-through' : 'none' }}>{s.name}</td>
                      <td>{s.brand}</td><td>{s.referencePrice || '—'}</td><td>{s.quantity}</td>
                      <td><input className="input" style={{ minWidth: 140 }} value={s.note} onChange={(e) => update((p) => ({ ...p, shopping: p.shopping.map((x) => x.id === s.id ? { ...x, note: e.target.value } : x) }))} placeholder="备注" /></td>
                      <td><button className="btn btn-danger btn-sm" onClick={() => update((p) => ({ ...p, shopping: p.shopping.filter((x) => x.id !== s.id) }))}>删除</button></td>
                    </tr>
                  ))}
                </tbody>
              </table></div>
            )}
          </div>
        )}

        {/* ============ 出行清单 ============ */}
        {tab === '出行清单' && (
          <div className="grid grid-2">
            <div className="card">
              <SectionTitle title="行前准备" desc="可以分别勾选个人物品，也可记录共同准备事项。" right={
                <button className="btn btn-secondary btn-sm" onClick={async () => {
                  const label = window.prompt('自定义准备事项名称');
                  if (!label?.trim()) return;
                  update((p) => ({ ...p, packing: [...p.packing, { id: uid('pack'), label: label.trim(), checked: false, owner: '共同', custom: true }] }));
                }}>+ 自定义</button>
              } />
              {['个人', '共同'].map((owner) => (
                <div key={owner} className="mb-lg">
                  <h4 className="h4 mb">{owner}事项</h4>
                  {plan.packing.filter((p) => p.owner === owner).map((p) => (
                    <div key={p.id} className="row-between" style={{ padding: '9px 0', borderBottom: '1px solid var(--border)' }}>
                      <label className="checkbox-line"><input type="checkbox" checked={p.checked} onChange={() => update((pl) => ({ ...pl, packing: pl.packing.map((x) => x.id === p.id ? { ...x, checked: !x.checked } : x) }))} /><span className={p.checked ? 'muted' : ''}>{p.label}</span></label>
                      <div className="row">
                        <select className="select" style={{ width: 92, minHeight: 32 }} value={p.owner} onChange={(e) => update((pl) => ({ ...pl, packing: pl.packing.map((x) => x.id === p.id ? { ...x, owner: e.target.value } : x) }))}>
                          <option>个人</option><option>共同</option>
                        </select>
                        <button className="btn btn-ghost btn-sm" onClick={() => update((pl) => ({ ...pl, packing: pl.packing.filter((x) => x.id !== p.id) }))}>删除</button>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
              <div className="notice notice-warn">转换插头为韩国常见 C/F 型两圆孔、220V；实际出发前请再次确认电器规格。</div>
            </div>

            <div className="card">
              <SectionTitle title="旅行倒计时" desc="根据计划中的出发日期自动计算。" />
              <div style={{ fontSize: 56, fontWeight: 800, color: 'var(--accent)', lineHeight: 1.1 }}>
                {countdown !== null && countdown >= 0 ? countdown : '—'}
                <span style={{ fontSize: 18, marginLeft: 8 }}>天</span>
              </div>
              <p className="muted mt-sm">{formatDateCN(plan.departDate)} 出发</p>
              <div className="progress mt"><i style={{ width: `${prepProgress}%` }} /></div>
              <p className="small muted mt-sm">准备完成 {prepProgress}%</p>
              {!plan.packing.length && <button className="btn btn-secondary mt" onClick={() => update((p) => ({ ...p, packing: defaultPackingList(plan.id) }))}>恢复默认清单</button>}
            </div>
          </div>
        )}

        {/* ============ 想法记录 ============ */}
        {tab === '想法记录' && (
          <div className="with-sidebar">
            <div className="card">
              <SectionTitle title="各自的想法，一起整理的行程" desc="每条想法都记录作者与时间，便于区分是谁提出的。" />
              <div className="field mb"><label>你的称呼</label><input className="input" style={{ maxWidth: 240 }} value={author} onChange={(e) => setAuthor(e.target.value)} /></div>
              <textarea className="textarea" value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="写下想去的地方、想吃的餐厅、想买的商品…" />
              <button className="btn btn-primary mt" onClick={() => {
                if (!idea.trim()) { notify('写点内容再保存'); return; }
                addIdea(plan.id, idea.trim(), author);
                setIdea('');
              }}>保存想法</button>
              <div className="mt-lg">
                {plan.ideas.length === 0 ? <p className="small muted">还没有想法记录。</p> : plan.ideas.map((it) => (
                  <div key={it.id} className="card card-flat mb" style={{ padding: 14 }}>
                    <div className="row-between"><strong className="small">{it.author}</strong><span className="tiny muted">{new Date(it.updatedAt).toLocaleString('zh-CN')}</span></div>
                    <p className="mt-sm">{it.text}</p>
                    <button className="btn btn-danger btn-sm mt-sm" onClick={() => update((p) => ({ ...p, ideas: p.ideas.filter((x) => x.id !== it.id) }))}>删除</button>
                  </div>
                ))}
              </div>
            </div>
            <aside className="sidebar">
              <div className="card">
                <h3 className="h3 mb">共同规划提示</h3>
                <p className="small muted">先各写各的想法，再一起把确定的内容移入每日行程与购物清单。所有修改都会显示作者与更新时间。</p>
              </div>
            </aside>
          </div>
        )}

        {/* ============ 分享与备份 ============ */}
        {tab === '分享与备份' && (
          <div className="with-sidebar">
            <div className="stack-lg">
              <div className="card">
                <SectionTitle title="专属分享链接" desc="把链接发给另一个人，对方打开即可查看和更新同一份计划。" />
                <div className="row">
                  <input className="input" style={{ maxWidth: 520 }} readOnly value={plan.shareToken ? buildShareUrl(plan.shareToken) : '分享已撤销'} />
                  <button className="btn btn-secondary" disabled={!plan.shareToken} onClick={async () => {
                    const ok = await copyText(buildShareUrl(plan.shareToken));
                    notify(ok ? '分享链接已复制' : '复制失败，请手动选择链接');
                  }}>复制链接</button>
                </div>
                <div className="row mt">
                  <button className="btn btn-danger" onClick={() => {
                    if (window.confirm('撤销后原链接将无法访问这份计划，确定继续？')) {
                      update((p) => ({ ...p, shareToken: '' }));
                      notify('分享链接已撤销');
                    }
                  }}>撤销分享链接</button>
                  <button className="btn btn-primary" disabled={!plan.shareToken} onClick={() => syncPlanNow(plan.id)}>立即同步</button>
                </div>
                <div className="notice mt">
                  <span>ⓘ</span><div>
                    同步状态：{syncEnabled ? (plan.shareToken ? '可同步（需已在云端创建）' : '已撤销') : '未配置云端，仅在本机保存'}。
                    {lastSyncError && <div className="mt-sm">最近错误：{lastSyncError}</div>}
                    链接使用随机代码，不会暴露在公开列表中。要启用跨设备同步，需要配置 Supabase（见 README）。
                  </div>
                </div>
              </div>

              <div className="card">
                <SectionTitle title="备份与恢复" desc="导出 JSON 做完整备份，导出 CSV 看消费明细。" />
                <div className="row">
                  <button className="btn btn-secondary" onClick={exportJson}>导出 JSON 备份</button>
                  <button className="btn btn-secondary" onClick={exportCsv}>导出 CSV 明细</button>
                  <button className="btn btn-secondary" onClick={() => fileRef.current?.click()}>从 JSON 恢复</button>
                  <input ref={fileRef} type="file" accept="application/json" className="hide" onChange={(e) => { const f = e.target.files?.[0]; if (f) restoreJson(f); e.target.value = ''; }} />
                </div>
              </div>

              <div className="card">
                <SectionTitle title="旅行结束后" desc="用这份消费总结回顾预算执行情况。" />
                <div className="row" style={{ gap: 24 }}>
                  <div><div className="tiny muted">预算</div><div className="bold">{formatMoney(plan.budget)}</div></div>
                  <div><div className="tiny muted">已花费</div><div className="bold">{formatMoney(totals.spentCny)}</div></div>
                  <div><div className="tiny muted">剩余</div><div className="bold" style={{ color: totals.remaining < 0 ? 'var(--danger)' : 'var(--success)' }}>{formatMoney(totals.remaining)}</div></div>
                </div>
                <div className="mt">{Object.entries(totals.byCategory).sort((a, b) => b[1] - a[1]).map(([cat, v]) => <div key={cat} className="row-between small" style={{ padding: '4px 0' }}><span>{cat}</span><strong>{formatMoney(v)}</strong></div>)}</div>
              </div>

              <div className="card">
                <SectionTitle title="删除计划" desc="删除后本机数据不可恢复；若已同步到云端，请同时撤销分享链接。" />
                <button className="btn btn-danger" onClick={() => { if (window.confirm(`确定删除「${plan.title}」？`)) { deletePlan(plan.id); window.location.href = fullHref('/plans'); } }}>删除这份计划</button>
              </div>
            </div>
            <aside className="sidebar">
              <div className="card">
                <h3 className="h3 mb">更新信息</h3>
                <div className="small muted">创建于 {new Date(plan.createdAt).toLocaleString('zh-CN')}</div>
                <div className="small muted mt-sm">最近更新 {new Date(plan.updatedAt).toLocaleString('zh-CN')}</div>
                <div className="small muted mt-sm">创建者 {plan.ownerKey}</div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}

/* ------------------------------- 每日行程 ------------------------------- */
function ItineraryTab({
  plan, dates, newDate, setNewDate, update, notify,
}: {
  plan: TravelPlan;
  dates: string[];
  newDate: string;
  setNewDate: (v: string) => void;
  update: (fn: (p: TravelPlan) => TravelPlan) => void;
  notify: (m: string) => void;
}) {
  const [draft, setDraft] = useState<Omit<ItineraryItem, 'id' | 'order'>>({
    date: plan.departDate, startTime: '09:00', endTime: '11:00', title: '',
    category: '景点', address: '', mapQuery: '', transport: '地铁 / 步行', estimatedCost: 0, note: '',
  });

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('seoul:itinerary-prefill');
      if (raw) {
        const p = JSON.parse(raw) as Partial<ItineraryItem>;
        setDraft((d) => ({ ...d, title: p.title || d.title, address: p.address || d.address, mapQuery: p.mapQuery || d.mapQuery, category: (p.category as ItineraryItem['category']) || d.category, date: p.date || d.date }));
        sessionStorage.removeItem('seoul:itinerary-prefill');
      }
    } catch { /* ignore */ }
  }, []);

  const selected = newDate || plan.departDate;
  const items = plan.itinerary.filter((i) => i.date === selected).sort((a, b) => a.order - b.order || a.startTime.localeCompare(b.startTime));

  function add() {
    if (!draft.title.trim()) { notify('请填写地点名称'); return; }
    update((p) => ({
      ...p,
      itinerary: [...p.itinerary, { ...draft, date: selected, id: uid('item'), order: p.itinerary.length }],
    }));
    setDraft({ ...draft, title: '', address: '', mapQuery: '', note: '', estimatedCost: 0 });
    notify('已加入当日行程');
  }

  function move(id: string, dir: -1 | 1) {
    const sorted = [...plan.itinerary].sort((a, b) => a.order - b.order);
    const idx = sorted.findIndex((x) => x.id === id);
    const next = idx + dir;
    if (idx < 0 || next < 0 || next >= sorted.length) return;
    const a = sorted[idx]; const b = sorted[next];
    update((p) => ({
      ...p,
      itinerary: p.itinerary.map((x) => x.id === a.id ? { ...x, order: b.order } : x.id === b.id ? { ...x, order: a.order } : x),
    }));
  }

  return (
    <div className="stack-lg">
      <div className="card">
        <SectionTitle title="安排每日行程" desc="按日期添加地点、时间、交通与预计费用；顺序可调整。" />
        <div className="chip-row mb">
          {dates.map((d, i) => (
            <button key={d} className={`chip ${selected === d ? 'active' : ''}`} onClick={() => { setNewDate(d); setDraft({ ...draft, date: d }); }}>
              DAY {i + 1} · {d.slice(5)}
            </button>
          ))}
        </div>

        <div className="form-grid-4" id="itinerary-form">
          <div className="field"><label>地点名称 *</label><input className="input" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="如 明洞 Olive Young" /></div>
          <div className="field"><label>分类</label>
            <select className="select" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value as ItineraryItem['category'] })}>
              {['景点', '美食', '咖啡厅', '购物', '住宿', '体验活动', 'Daiso', 'Olive Young', '酒店', '其他'].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="field"><label>开始时间</label><input type="time" className="input" value={draft.startTime} onChange={(e) => setDraft({ ...draft, startTime: e.target.value })} /></div>
          <div className="field"><label>结束时间</label><input type="time" className="input" value={draft.endTime} onChange={(e) => setDraft({ ...draft, endTime: e.target.value })} /></div>
          <div className="field"><label>地址</label><input className="input" value={draft.address} onChange={(e) => setDraft({ ...draft, address: e.target.value })} /></div>
          <div className="field"><label>地图搜索关键词</label><input className="input" value={draft.mapQuery} onChange={(e) => setDraft({ ...draft, mapQuery: e.target.value })} placeholder="韩文名称更准确" /></div>
          <div className="field"><label>交通方式</label><input className="input" value={draft.transport} onChange={(e) => setDraft({ ...draft, transport: e.target.value })} /></div>
          <div className="field"><label>预计费用（¥）</label><input className="input" inputMode="numeric" value={draft.estimatedCost || ''} onChange={(e) => setDraft({ ...draft, estimatedCost: parseAmount(e.target.value) })} /></div>
          <div className="field" style={{ gridColumn: '1 / -1' }}><label>备注</label><input className="input" value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} /></div>
        </div>
        <div className="row mt"><button className="btn btn-primary" onClick={add}>加入 {selected} 的行程</button></div>
      </div>

      <div className="with-sidebar">
        <div className="card">
          <SectionTitle title={`${formatDateCN(selected)} 路线`} desc="距离与交通时间请以 Naver / Kakao 地图实时结果为准，本站不虚构路线数据。" right={<button className="btn btn-secondary btn-sm" onClick={() => {
            const q = items.map((i) => i.mapQuery || i.title).join(' → ');
            notify(q ? `路线顺序：${q}（请在地图中查看具体距离）` : '当天还没有地点');
          }}>复制路线顺序</button>} />
          {items.length === 0 ? <div className="empty"><h3>这天还没有安排</h3><p>从上方表单添加第一个地点。</p></div> : (
            <div className="timeline">
              {items.map((it, i) => (
                <div className="timeline-item" key={it.id}>
                  <div className="timeline-time">{it.startTime}<br /><span className="muted">{it.endTime}</span></div>
                  <div className="timeline-dot"><i /></div>
                  <div className="card card-flat" style={{ padding: 14 }}>
                    <div className="row-between">
                      <strong>{i + 1}. {it.title}</strong>
                      <span className="tag">{it.category}</span>
                    </div>
                    <div className="small muted mt-sm">{it.address || '地址未填写'}</div>
                    <div className="small muted mt-sm">🚇 {it.transport} · 预计 {formatMoney(it.estimatedCost)}</div>
                    {it.note && <div className="small mt-sm">{it.note}</div>}
                    <div className="row mt-sm">
                      <a className="btn btn-secondary btn-sm" href={naverMapUrl(it.mapQuery || it.title)} target="_blank" rel="noopener noreferrer">Naver 导航</a>
                      <a className="btn btn-secondary btn-sm" href={kakaoMapUrl(it.mapQuery || it.title)} target="_blank" rel="noopener noreferrer">Kakao 导航</a>
                      <button className="btn btn-ghost btn-sm" onClick={() => move(it.id, -1)}>↑</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => move(it.id, 1)}>↓</button>
                      <button className="btn btn-danger btn-sm" onClick={() => update((p) => ({ ...p, itinerary: p.itinerary.filter((x) => x.id !== it.id) }))}>删除</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <aside className="sidebar">
          <div className="map-embed">
            <div style={{ fontSize: 28 }}>◎</div>
            <strong>每日路线地图</strong>
            <div className="small">已为每个地点提供 Naver Map 与 KakaoMap 导航入口。距离与耗时请在地图中查询，本站不提供未经验证的路线计算。</div>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ------------------------------- 预算 ------------------------------- */
function BudgetTab({
  plan, fx, setFx, totals, update, author, notify,
}: {
  plan: TravelPlan;
  fx: Fx;
  setFx: (v: Fx) => void;
  totals: {
    spent: number;
    spentCny: number;
    remaining: number;
    shared: number;
    personal: number;
    byCategory: Record<string, number>;
    owed: { person: string; amount: number }[];
  };
  update: (fn: (p: TravelPlan) => TravelPlan) => void;
  author: string;
  notify: (m: string) => void;
}) {
  const [draft, setDraft] = useState({
    amount: '', currency: 'CNY' as 'CNY' | 'KRW', category: '餐饮' as ExpenseCategory,
    payer: author, shared: true, splitWith: 'AA 均摊', date: plan.departDate, note: '',
  });
  useEffect(() => setDraft((d) => ({ ...d, payer: author })), [author]);

  function add() {
    const amt = parseAmount(draft.amount);
    if (amt <= 0) { notify('请输入有效金额'); return; }
    const e: Expense = {
      id: uid('exp'), amount: amt, currency: draft.currency, category: draft.category,
      payer: draft.payer || '未填写', shared: draft.shared, splitWith: draft.splitWith,
      date: draft.date, note: draft.note, createdBy: author,
      updatedAt: new Date().toISOString(),
    };
    update((p) => ({ ...p, expenses: [e, ...p.expenses] }));
    setDraft({ ...draft, amount: '', note: '' });
    notify('已记录支出');
  }

  return (
    <div className="stack-lg">
      <div className="card pad-lg">
        <SectionTitle title="预算设置与汇率" desc="汇率必须来自你查询的来源并填写更新时间；本站不提供伪实时汇率。" />
        <div className="form-grid-4">
          <div className="field"><label>总预算（¥）</label><input className="input" inputMode="numeric" value={plan.budget} onChange={(e) => update((p) => ({ ...p, budget: parseAmount(e.target.value) }))} /></div>
          <div className="field"><label>汇率：1 CNY = ? KRW</label><input className="input" inputMode="decimal" value={fx.rate} onChange={(e) => setFx({ ...fx, rate: e.target.value })} placeholder="如 200" /></div>
          <div className="field"><label>汇率来源</label><input className="input" value={fx.source} onChange={(e) => setFx({ ...fx, source: e.target.value })} placeholder="如 Naver 金融" /></div>
          <div className="field"><label>汇率更新时间</label><input className="input" type="datetime-local" value={fx.updatedAt} onChange={(e) => setFx({ ...fx, updatedAt: e.target.value })} /></div>
        </div>
        <div className="small muted mt-sm">
          参考来源：<a className="text-link" href="https://finance.naver.com/marketindex/" target="_blank" rel="noopener noreferrer">Naver 金融 ↗</a> ·
          <a className="text-link" style={{ marginLeft: 8 }} href="https://www.boc.cn/sourcedb/whpj/" target="_blank" rel="noopener noreferrer">中国银行外汇牌价 ↗</a>
          {fx.rate && (!fx.source || !fx.updatedAt) && <span className="tag tag-warn" style={{ marginLeft: 8 }}>请补充来源与更新时间</span>}
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat"><div className="label">总预算</div><div className="value">{formatMoney(plan.budget)}</div></div>
        <div className="stat"><div className="label">已花费（折算 ¥）</div><div className="value danger">{formatMoney(totals.spentCny)}</div></div>
        <div className="stat"><div className="label">剩余预算</div><div className={`value ${totals.remaining < 0 ? 'danger' : 'success'}`}>{formatMoney(totals.remaining)}</div></div>
        <div className="stat"><div className="label">共同 / 个人</div><div className="value" style={{ fontSize: 17 }}>{formatMoney(totals.shared)} / {formatMoney(totals.personal)}</div></div>
      </div>

      <div className="card pad-lg">
        <SectionTitle title="记录支出" desc="支持人民币与韩元、两名付款人、共同支出与分摊方式。" />
        <div className="form-grid-4">
          <div className="field"><label>金额</label><input className="input" inputMode="decimal" value={draft.amount} onChange={(e) => setDraft({ ...draft, amount: e.target.value })} placeholder="0" /></div>
          <div className="field"><label>币种</label><select className="select" value={draft.currency} onChange={(e) => setDraft({ ...draft, currency: e.target.value as 'CNY' | 'KRW' })}><option value="CNY">人民币 CNY</option><option value="KRW">韩元 KRW</option></select></div>
          <div className="field"><label>支出类别</label><select className="select" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value as ExpenseCategory })}>{EXPENSE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div className="field"><label>付款人</label><input className="input" value={draft.payer} onChange={(e) => setDraft({ ...draft, payer: e.target.value })} /></div>
          <div className="field"><label>日期</label><input type="date" className="input" value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })} /></div>
          <div className="field"><label>分摊方式</label><select className="select" value={draft.splitWith} onChange={(e) => setDraft({ ...draft, splitWith: e.target.value })}><option>AA 均摊</option><option>单独承担</option><option>对方请客</option><option>其他</option></select></div>
          <div className="field" style={{ alignSelf: 'end' }}><label className="checkbox-line"><input type="checkbox" checked={draft.shared} onChange={(e) => setDraft({ ...draft, shared: e.target.checked })} />共同支出</label></div>
          <div className="field"><label>备注</label><input className="input" value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} /></div>
        </div>
        <div className="row mt"><button className="btn btn-primary" onClick={add}>保存支出</button></div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 className="h3 mb">分类支出</h3>
          {Object.entries(totals.byCategory).length === 0 ? <p className="small muted">还没有支出记录。</p> : Object.entries(totals.byCategory).sort((a, b) => b[1] - a[1]).map(([cat, v]) => (
            <div key={cat} className="mb">
              <div className="row-between small"><span>{cat}</span><strong>{formatMoney(v as number)}</strong></div>
              <div className="progress thin mt-sm"><i style={{ width: `${Math.min(100, Math.round(((v as number) / Math.max(1, totals.spentCny)) * 100))}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="card">
          <h3 className="h3 mb">费用差额（AA 计算）</h3>
          {!Number(fx.rate) && <div className="notice notice-warn mb">未填写汇率，韩元支出未折算，以下差额仅含人民币支出。</div>}
          {totals.owed.length === 0 ? <p className="small muted">还没有可结算的支出。</p> : totals.owed.map((o: { person: string; amount: number }) => (
            <div className="row-between small" key={o.person} style={{ padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
              <span>{o.person}</span>
              <strong style={{ color: o.amount > 0 ? 'var(--success)' : o.amount < 0 ? 'var(--danger)' : 'inherit' }}>
                {o.amount > 0 ? `应收 ${formatMoney(o.amount)}` : o.amount < 0 ? `应付 ${formatMoney(-o.amount)}` : '已结清'}
              </strong>
            </div>
          ))}
          <p className="tiny muted mt">正值表示垫付多于应承担金额；负值表示还需补付。按填写的付款人与 AA 分摊方式估算。</p>
        </div>
      </div>

      {plan.expenses.length > 0 && (
        <div className="table-wrap"><table className="data">
          <thead><tr><th>日期</th><th>类别</th><th>金额</th><th>付款人</th><th>分摊</th><th>作者 / 更新时间</th><th>备注</th><th /></tr></thead>
          <tbody>
            {plan.expenses.map((e) => (
              <tr key={e.id}>
                <td>{e.date}</td><td>{e.category}</td><td><strong>{formatMoney(e.amount, e.currency)}</strong></td>
                <td>{e.payer}</td><td>{e.shared ? `共同 · ${e.splitWith}` : '个人'}</td>
                <td className="tiny muted">{e.createdBy}<br />{new Date(e.updatedAt).toLocaleString('zh-CN')}</td>
                <td>{e.note}</td>
                <td><button className="btn btn-danger btn-sm" onClick={() => update((p) => ({ ...p, expenses: p.expenses.filter((x) => x.id !== e.id) }))}>删除</button></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      )}
    </div>
  );
}
