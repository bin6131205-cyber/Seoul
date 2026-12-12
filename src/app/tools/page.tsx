'use client';

import { useState } from 'react';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import { EMERGENCY_CONTACTS, EXCHANGE_RATE_SOURCES } from '@/data/checklist';
import { convertCurrency, formatMoney, href } from '@/lib/utils';

export default function ToolsPage() {
  const [rate, setRate] = useState('');
  const [amount, setAmount] = useState('');
  const [from, setFrom] = useState<'CNY' | 'KRW'>('CNY');
  const result = convertCurrency(Number(amount) || 0, from, from === 'CNY' ? 'KRW' : 'CNY', Number(rate) || 0);

  return (
    <>
      <PageHead
        eyebrow="Tools · 实用工具"
        title="旅行实用工具"
        lead="天气、汇率换算、eSIM、退税与紧急联系方式。实时数据一律标注来源与更新时间，本站不提供伪实时数值。"
      />
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            <div className="card pad-lg">
              <h2 className="h2">汇率换算</h2>
              <p className="small muted mt-sm">请先到来源网站查询汇率，再手动填入。换算结果仅供预算估算。</p>
              <div className="form-grid mt">
                <div className="field"><label>金额</label><input className="input" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0" /></div>
                <div className="field"><label>原币种</label>
                  <select className="select" value={from} onChange={(e) => setFrom(e.target.value as 'CNY' | 'KRW')}>
                    <option value="CNY">人民币 CNY</option><option value="KRW">韩元 KRW</option>
                  </select>
                </div>
                <div className="field"><label>汇率：1 CNY = ? KRW</label><input className="input" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="请输入你查到的汇率" /></div>
                <div className="field"><label>换算结果</label><input className="input" readOnly value={from === 'CNY' ? `${result.toLocaleString('zh-CN')} KRW` : formatMoney(result, 'CNY')} /></div>
              </div>
              <h3 className="h4 mt-lg">汇率来源</h3>
              <ul className="small mt-sm">
                {EXCHANGE_RATE_SOURCES.map((s) => (
                  <li key={s.name} style={{ padding: '4px 0' }}><a className="text-link" href={s.url} target="_blank" rel="noopener noreferrer">{s.name} ↗</a> <span className="muted">· {s.note}</span></li>
                ))}
              </ul>
              <div className="notice notice-warn mt"><span>ⓘ</span><span>请记录你查询的时间；汇率会变动，本站不会自动给出“实时汇率”。</span></div>
            </div>

            <div className="card pad-lg">
              <h2 className="h2">韩国天气</h2>
              <p className="small muted mt-sm">天气变化快，请出发前查看官方或本地天气服务。</p>
              <div className="row mt">
                <a className="btn btn-secondary" href="https://weather.naver.com/" target="_blank" rel="noopener noreferrer">Naver 天气 ↗</a>
                <a className="btn btn-secondary" href="https://www.weather.go.kr/w/index.do" target="_blank" rel="noopener noreferrer">韩国气象厅 ↗</a>
              </div>
              <div className="notice mt"><span>ⓘ</span><span>本站不内嵌无法核实的天气数据，避免显示过期或错误预报。</span></div>

              <h3 className="h4 mt-lg">eSIM 与电话卡</h3>
              <ul className="small muted mt-sm">
                <li>· 出发前确认手机是否支持 eSIM 与频段。</li>
                <li>· 购买时核对有效期、流量与是否支持热点共享。</li>
                <li>· 落地后按运营商说明激活，保留订单与客服信息。</li>
              </ul>

              <h3 className="h4 mt-lg">韩国退税</h3>
              <ul className="small muted mt-sm">
                <li>· 在同一家退税商店消费达到门槛时可申请退税。</li>
                <li>· 机场退税需要在值机与安检前预留时间。</li>
                <li>· 门槛、材料与流程请以店铺与海关现场公告为准。</li>
              </ul>
              <a className="text-link mt" style={{ display: 'inline-block' }} href="https://english.visitkorea.or.kr/" target="_blank" rel="noopener noreferrer">Visit Korea 官方信息 ↗</a>
            </div>
          </div>

          <div className="card pad-lg mt-lg">
            <h2 className="h2">紧急联系方式</h2>
            <div className="grid grid-2 mt">
              {EMERGENCY_CONTACTS.map((c) => (
                <div key={c.name} className="card card-flat">
                  <div className="row-between"><strong>{c.name}</strong><span style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent)' }}>{c.number}</span></div>
                  <div className="small muted mt-sm">{c.note}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card pad-lg mt-lg">
            <h2 className="h2">数据导出与备份</h2>
            <p className="small muted mt-sm">在计划详情页的「分享与备份」中可导出 JSON 备份与 CSV 消费明细，并从 JSON 恢复。</p>
            <Link className="btn btn-primary mt" href={href('/plans')}>前往我的计划</Link>
          </div>
        </div>
      </section>
    </>
  );
}
