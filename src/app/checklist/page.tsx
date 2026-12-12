'use client';

import { useState } from 'react';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import { useApp } from '@/lib/store';
import { defaultPackingList } from '@/data/checklist';
import { uid, href } from '@/lib/utils';

export default function ChecklistPage() {
  const { plans, ready, updatePlan } = useApp();
  const [planId, setPlanId] = useState('');
  const [tab, setTab] = useState<'packing' | 'shopping'>('packing');
  const plan = plans.find((p) => p.id === planId) || plans[0];

  if (!ready) return <div className="container section"><div className="card">正在载入…</div></div>;

  return (
    <>
      <PageHead eyebrow="Checklists · 行前准备" title="出行清单与购物清单" lead="按计划整理要带的东西和想买的商品；两份清单都可以直接保存在旅行计划里。" />

      <section className="section">
        <div className="container">
          {plans.length === 0 ? (
            <div className="empty">
              <h3>还没有旅行计划</h3>
              <p>清单依附于旅行计划，创建计划后即可使用。</p>
              <Link className="btn btn-primary mt" href={href('/plans')}>创建计划</Link>
            </div>
          ) : (
            <>
              <div className="row-between mb-lg">
                <div className="row">
                  <span className="small muted">当前计划</span>
                  <select className="select" style={{ width: 220 }} value={plan?.id} onChange={(e) => setPlanId(e.target.value)}>
                    {plans.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                  </select>
                </div>
                <div className="chip-row">
                  <button className={`chip ${tab === 'packing' ? 'active' : ''}`} onClick={() => setTab('packing')}>出行清单</button>
                  <button className={`chip ${tab === 'shopping' ? 'active' : ''}`} onClick={() => setTab('shopping')}>购物清单</button>
                </div>
              </div>

              {plan && tab === 'packing' && (
                <div className="card pad-lg">
                  <div className="row-between mb">
                    <h2 className="h2">出行清单</h2>
                    <button className="btn btn-secondary btn-sm" onClick={() => {
                      const label = window.prompt('新增准备事项');
                      if (!label?.trim()) return;
                      updatePlan(plan.id, (p) => ({ ...p, packing: [...p.packing, { id: uid('pack'), label: label.trim(), checked: false, owner: '共同', custom: true }] }));
                    }}>+ 自定义</button>
                  </div>
                  <div className="grid grid-2">
                    {['个人', '共同'].map((owner) => (
                      <div key={owner}>
                        <h3 className="h3 mb">{owner}事项</h3>
                        {plan.packing.filter((p) => p.owner === owner).map((p) => (
                          <label key={p.id} className="checkbox-line" style={{ display: 'flex', padding: '7px 0', borderBottom: '1px solid var(--border)' }}>
                            <input type="checkbox" checked={p.checked} onChange={() => updatePlan(plan.id, (pl) => ({ ...pl, packing: pl.packing.map((x) => x.id === p.id ? { ...x, checked: !x.checked } : x) }))} />
                            <span className={p.checked ? 'muted' : ''}>{p.label}</span>
                          </label>
                        ))}
                      </div>
                    ))}
                  </div>
                  {!plan.packing.length && <button className="btn btn-secondary mt" onClick={() => updatePlan(plan.id, (p) => ({ ...p, packing: defaultPackingList(plan.id) }))}>恢复默认清单</button>}
                  <div className="notice mt"><span>ⓘ</span><div>护照、签证/入境材料、机票与酒店订单请至少在出发前一天确认。</div></div>
                </div>
              )}

              {plan && tab === 'shopping' && (
                <div className="card pad-lg">
                  <h2 className="h2 mb">购物清单</h2>
                  {plan.shopping.length === 0 ? <p className="small muted">还没有商品，可在计划详情页的「购物清单」中添加。</p> : (
                    <div className="grid grid-2">
                      {plan.shopping.map((s) => (
                        <label key={s.id} className="checkbox-line card card-flat" style={{ display: 'flex', padding: 14 }}>
                          <input type="checkbox" checked={s.purchased} onChange={() => updatePlan(plan.id, (p) => ({ ...p, shopping: p.shopping.map((x) => x.id === s.id ? { ...x, purchased: !x.purchased } : x) }))} />
                          <span><strong>{s.name}</strong> <span className="muted small">{s.brand} {s.referencePrice} ×{s.quantity}</span></span>
                        </label>
                      ))}
                    </div>
                  )}
                  <Link className="text-link mt" style={{ display: 'inline-block' }} href={href(`/plan/?id=${plan.id}&tab=购物清单`)}>在计划中编辑 →</Link>
                </div>
              )}

              <div className="notice notice-warn mt">
                <span>ⓘ</span><div>清单修改后会自动保存在本机，并通过计划的分享链接同步（需已配置云端服务）。</div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
