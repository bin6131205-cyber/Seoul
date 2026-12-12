'use client';

import { useState } from 'react';
import { useApp } from '@/lib/store';
import type { FlightQuery, HotelQuery } from '@/lib/types';
import { uid, parseAmount } from '@/lib/utils';

function PlanSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const { plans } = useApp();
  return (
    <select className="select" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">请选择一份旅行计划</option>
      {plans.filter((p) => !p.archived).map((p) => (
        <option key={p.id} value={p.id}>{p.title}</option>
      ))}
    </select>
  );
}

export function AddFlightToPlan({ query, platform }: { query: FlightQuery; platform: string }) {
  const { plans, updatePlan, notify } = useApp();
  const [open, setOpen] = useState(false);
  const [planId, setPlanId] = useState('');
  const [airline, setAirline] = useState('');
  const [flightNo, setFlightNo] = useState('');
  const [departTime, setDepartTime] = useState('');
  const [arriveTime, setArriveTime] = useState('');
  const [price, setPrice] = useState('');

  if (!plans.length) {
    return <a className="btn btn-ghost btn-sm" href="#plan-tip">先创建计划</a>;
  }

  function submit() {
    if (!planId) { notify('请先选择旅行计划'); return; }
    updatePlan(planId, (p) => ({
      ...p,
      flights: [...p.flights, {
        id: uid('flight'),
        from: query.from,
        to: query.to,
        airline: airline || '待填写',
        flightNo: flightNo || '待填写',
        departTime,
        arriveTime,
        date: query.departDate,
        price: parseAmount(price),
        currency: 'CNY',
        platform,
        note: platform ? `搜索平台：${platform}；价格为用户手动录入` : '用户手动录入',
      }],
    }));
    notify('已把航班记录加入计划');
    setOpen(false);
    setAirline(''); setFlightNo(''); setDepartTime(''); setArriveTime(''); setPrice('');
  }

  return (
    <>
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen((v) => !v)}>
        {open ? '收起' : '加入旅行计划'}
      </button>
      {open && (
        <div className="card card-flat mt-sm" style={{ padding: 14, background: 'var(--bg-soft)' }}>
          <div className="small muted mb">请输入你在平台实际看到的航班信息；本站不会编造航班或价格。</div>
          <div className="form-grid-3">
            <div className="field"><label>旅行计划</label><PlanSelect value={planId} onChange={setPlanId} /></div>
            <div className="field"><label>航空公司</label><input className="input" value={airline} onChange={(e) => setAirline(e.target.value)} placeholder="如：大韩航空" /></div>
            <div className="field"><label>航班号</label><input className="input" value={flightNo} onChange={(e) => setFlightNo(e.target.value)} placeholder="如：KE866" /></div>
            <div className="field"><label>起飞时间</label><input className="input" type="time" value={departTime} onChange={(e) => setDepartTime(e.target.value)} /></div>
            <div className="field"><label>到达时间</label><input className="input" type="time" value={arriveTime} onChange={(e) => setArriveTime(e.target.value)} /></div>
            <div className="field"><label>实付含税价（¥）</label><input className="input" inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="手动填写" /></div>
          </div>
          <div className="row mt">
            <button type="button" className="btn btn-primary btn-sm" onClick={submit}>保存航班</button>
            <span className="tiny muted">出发 {query.from} → 到达 {query.to} · {query.departDate}</span>
          </div>
        </div>
      )}
    </>
  );
}

export function AddHotelToPlan({ query, hotelName = '', hotelAddress = '', price = '' }: {
  query: HotelQuery;
  hotelName?: string;
  hotelAddress?: string;
  price?: string;
}) {
  const { plans, updatePlan, notify } = useApp();
  const [open, setOpen] = useState(false);
  const [planId, setPlanId] = useState('');
  const [name, setName] = useState(hotelName);
  const [address, setAddress] = useState(hotelAddress);
  const [room, setRoom] = useState('');
  const [total, setTotal] = useState(price);
  const [platform, setPlatform] = useState('');
  const [bookingUrl, setBookingUrl] = useState('');

  if (!plans.length) {
    return <a className="btn btn-ghost btn-sm" href="#plan-tip">先创建计划</a>;
  }

  function submit() {
    if (!planId) { notify('请先选择旅行计划'); return; }
    updatePlan(planId, (p) => ({
      ...p,
      hotels: [...p.hotels, {
        id: uid('hotel'),
        name: name || '待填写酒店',
        address,
        checkIn: query.checkIn,
        checkOut: query.checkOut,
        roomType: room,
        price: parseAmount(total),
        currency: 'CNY',
        platform,
        bookingUrl,
        note: '用户手动录入的订单信息',
      }],
    }));
    notify('已把住宿加入计划');
    setOpen(false);
  }

  return (
    <>
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen((v) => !v)}>
        {open ? '收起' : '加入旅行计划'}
      </button>
      {open && (
        <div className="card card-flat mt-sm" style={{ padding: 14, background: 'var(--bg-soft)' }}>
          <div className="form-grid-3">
            <div className="field"><label>旅行计划</label><PlanSelect value={planId} onChange={setPlanId} /></div>
            <div className="field"><label>酒店名称</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></div>
            <div className="field"><label>地址</label><input className="input" value={address} onChange={(e) => setAddress(e.target.value)} /></div>
            <div className="field"><label>房型</label><input className="input" value={room} onChange={(e) => setRoom(e.target.value)} placeholder="如：标准双床房" /></div>
            <div className="field"><label>入住总价（¥）</label><input className="input" inputMode="numeric" value={total} onChange={(e) => setTotal(e.target.value)} /></div>
            <div className="field"><label>预订平台</label><input className="input" value={platform} onChange={(e) => setPlatform(e.target.value)} /></div>
            <div className="field" style={{ gridColumn: '1 / -1' }}><label>订单链接（可选）</label><input className="input" value={bookingUrl} onChange={(e) => setBookingUrl(e.target.value)} /></div>
          </div>
          <div className="row mt">
            <button type="button" className="btn btn-primary btn-sm" onClick={submit}>保存住宿</button>
            <span className="tiny muted">{query.checkIn} → {query.checkOut} · {query.guests} 人 · {query.rooms} 间</span>
          </div>
        </div>
      )}
    </>
  );
}
