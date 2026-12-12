'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PageHead from '@/components/PageHead';
import { useApp, type PlanInput } from '@/lib/store';
import { PLACES } from '@/data/places';
import type { TravelPlan } from '@/lib/types';
import { todayISO, addDaysISO, daysUntil, formatDateCN, formatMoney, href, copyText } from '@/lib/utils';

function PlansInner() {
  const router = useRouter();
  const {
    plans, createPlan, deletePlan, author, setAuthor, ready,
    syncEnabled, importSharedPlan, buildShareUrl, notify,
  } = useApp();

  const [showCreate, setShowCreate] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [shareCode, setShareCode] = useState('');
  const [form, setForm] = useState<PlanInput>({
    title: '', departDate: todayISO(), returnDate: addDaysISO(todayISO(), 4),
    origin: 'YNT', destination: 'seoul', travelers: ['我'], budget: 6000, note: '', author: '我',
  });

  useEffect(() => { if (author) setForm((f) => ({ ...f, author, travelers: [author] })); }, [author]);

  const [addPlaceId, setAddPlaceId] = useState<string | null>(null);
  const addPlace = useMemo(() => PLACES.find((p) => p.id === addPlaceId), [addPlaceId]);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setAddPlaceId(p.get('add'));
    const share = p.get('share');
    if (!share || !ready) return;
    importSharedPlan(share).then((plan) => {
      if (plan) router.replace(href(`/plan/?id=${plan.id}`));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (form.returnDate < form.departDate) { window.alert('返回日期不能早于出发日期'); return; }
    const plan = createPlan(form);
    setAuthor(form.author);
    setShowCreate(false);
    if (addPlace) {
      // 通过 URL 参数把地点带入新计划
      router.push(href(`/plan/?id=${plan.id}&add=${addPlace.id}`));
    }
  }

  async function importShare() {
    if (!shareCode.trim()) { notify('请输入分享链接中的代码'); return; }
    const plan = await importSharedPlan(shareCode.trim());
    if (!plan) notify('未找到该计划；云端同步未配置或链接已撤销');
    else router.push(href(`/plan/?id=${plan.id}`));
  }

  return (
    <>
      <PageHead
        eyebrow="Travel Plans · 旅行计划"
        title="我的旅行计划"
        lead="创建一份计划，整理机票、住宿、每日行程、预算与清单。通过专属链接让另一个人查看和更新同一份计划。"
      >
        {addPlace && (
          <div className="notice mt">
            <span>＋</span><div>你选择把「{addPlace.name}」加入计划。创建一个新计划后会自动带入，或进入已有计划的每日行程添加。</div>
          </div>
        )}
      </PageHead>

      <section className="section">
        <div className="container">
          <div className="row-between mb-lg">
            <div>
              <h2 className="h2">全部计划</h2>
              <p className="small muted mt-sm">共 {plans.length} 份 · 数据优先保存在本机，配置云端后可跨设备同步</p>
            </div>
            <div className="row">
              <button className="btn btn-secondary" onClick={() => setShowImport((v) => !v)}>导入分享链接</button>
              <button className="btn btn-primary" onClick={() => { setShowCreate(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>+ 创建新计划</button>
            </div>
          </div>

          <div id="plan-tip" className="notice mb">
            <span>ⓘ</span>
            <div>
              称呼（用于区分记录作者）：
              <input className="input" style={{ display: 'inline-block', width: 160, margin: '0 8px' }} value={author} onChange={(e) => setAuthor(e.target.value)} />
              <span className="tiny">此称呼会显示在想法、支出与清单的更新时间旁。当前云端同步：{syncEnabled ? '已配置' : '未配置（仅本机保存）'}</span>
            </div>
          </div>

          {showCreate && (
            <div className="card pad-lg mb" id="create">
              <h3 className="h3 mb">创建新计划</h3>
              <form onSubmit={submit}>
                <div className="form-grid-3">
                  <div className="field"><label>计划名称</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="如：首尔 5 日" /></div>
                  <div className="field"><label>出发日期</label><input type="date" className="input" value={form.departDate} onChange={(e) => setForm({ ...form, departDate: e.target.value })} required /></div>
                  <div className="field"><label>返回日期</label><input type="date" className="input" value={form.returnDate} min={form.departDate} onChange={(e) => setForm({ ...form, returnDate: e.target.value })} required /></div>
                  <div className="field"><label>出发机场</label>
                    <select className="select" value={form.origin} onChange={(e) => setForm({ ...form, origin: e.target.value })}>
                      <option value="YNT">烟台蓬莱 YNT</option><option value="TNA">济南遥墙 TNA</option><option value="TAO">青岛胶东 TAO</option>
                    </select>
                  </div>
                  <div className="field"><label>韩国目的地</label>
                    <select className="select" value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })}>
                      <option value="seoul">首尔</option><option value="busan">釜山</option>
                    </select>
                  </div>
                  <div className="field"><label>旅行人数</label><input className="input" value={form.travelers.join('、')} onChange={(e) => setForm({ ...form, travelers: e.target.value.split(/[、,，]/).map((s) => s.trim()).filter(Boolean) })} placeholder="我、同行者" /></div>
                  <div className="field"><label>预计总预算（¥）</label><input className="input" inputMode="numeric" value={form.budget} onChange={(e) => setForm({ ...form, budget: Number(e.target.value) || 0 })} /></div>
                  <div className="field"><label>你的称呼</label><input className="input" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} /></div>
                  <div className="field" style={{ gridColumn: '1 / -1' }}><label>备注</label><textarea className="textarea" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="想去的地方、想吃的店…" /></div>
                </div>
                <div className="row mt"><button className="btn btn-primary" type="submit">创建计划</button><button type="button" className="btn btn-secondary" onClick={() => setShowCreate(false)}>取消</button></div>
              </form>
            </div>
          )}

          {showImport && (
            <div className="card pad-lg mb">
              <h3 className="h3 mb">导入分享链接</h3>
              <p className="small muted mb">把分享链接中 share= 后面的代码粘贴到这里。</p>
              <div className="row">
                <input className="input" style={{ maxWidth: 480 }} value={shareCode} onChange={(e) => setShareCode(e.target.value)} placeholder="分享代码" />
                <button className="btn btn-primary" onClick={importShare}>载入计划</button>
                <button className="btn btn-ghost" onClick={() => { setShareCode(''); setShowImport(false); }}>取消</button>
              </div>
            </div>
          )}

          {plans.length === 0 ? (
            <div className="empty"><h3>还没有旅行计划</h3><p>点击「创建新计划」开始，或先去看看机票和住宿。</p></div>
          ) : (
            <div className="grid grid-3">
              {plans.map((p: TravelPlan) => {
                const d = daysUntil(p.departDate);
                return (
                  <div key={p.id} className="card card-hover">
                    <div className="row-between">
                      <span className="tag tag-accent">{p.destination === 'seoul' ? '首尔' : '釜山'}</span>
                      <span className="tag">{d !== null && d >= 0 ? `距出发 ${d} 天` : d === 0 ? '今天出发' : '已出发'}</span>
                    </div>
                    <h3 className="h2 mt-sm">{p.title}</h3>
                    <p className="small muted mt-sm">{formatDateCN(p.departDate)} → {formatDateCN(p.returnDate)}</p>
                    <p className="small muted">出发 {p.origin} · {p.travelers.join('、') || '未填写人数'}</p>
                    <div className="row mt" style={{ gap: 18 }}>
                      <div><div className="tiny muted">预算</div><div className="bold">{formatMoney(p.budget)}</div></div>
                      <div><div className="tiny muted">行程</div><div className="bold">{p.itinerary.length} 项</div></div>
                      <div><div className="tiny muted">想法</div><div className="bold">{p.ideas.length} 条</div></div>
                    </div>
                    <div className="card-footer row">
                      <Link className="btn btn-primary btn-sm" href={href(`/plan/?id=${p.id}`)}>打开计划</Link>
                      <button className="btn btn-secondary btn-sm" onClick={async () => { const ok = await copyText(buildShareUrl(p.shareToken)); notify(ok ? '分享链接已复制' : '复制失败，请在计划页手动复制'); }}>复制分享链接</button>
                      <button className="btn btn-danger btn-sm" onClick={() => { if (window.confirm(`确定删除「${p.title}」？此操作不可恢复。`)) deletePlan(p.id); }}>删除</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function PlansPage() {
  return (
    <Suspense fallback={<div className="container section"><div className="card">正在加载计划…</div></div>}>
      <PlansInner />
    </Suspense>
  );
}
