"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  budgetCategories,
  checklistGroups,
  emptyState,
  exportState,
  itemTypeLabels,
  importState,
  loadState,
  saveState,
  uid,
} from "@/lib/planner";
import type {
  PlanBooking,
  PlanBudget,
  PlanChecklist,
  PlanItem,
  PlanItemType,
  PlannerState,
} from "@/lib/planner";
import { allPlaces } from "@/data/places";
import { placeHref } from "@/lib/site";

type Tab = "plan" | "itinerary" | "bookings" | "checklist" | "budget";

const tabs: { key: Tab; label: string }[] = [
  { key: "plan", label: "行程概览" },
  { key: "itinerary", label: "日程安排" },
  { key: "bookings", label: "机票住宿" },
  { key: "checklist", label: "出行清单" },
  { key: "budget", label: "预算" },
];

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label style={{ display: "grid", gap: "0.35rem" }}>
      <span className="t-small" style={{ color: "var(--ink-3)" }}>
        {label}
      </span>
      {children}
    </label>
  );
}

export default function PlannerApp() {
  // 静态导出下服务端渲染只能拿到空状态，直接在 useState 里读
  // localStorage 会导致 hydration mismatch（服务端与首帧客户端不一致）。
  // 因此首帧统一渲染空状态，挂载后再从 localStorage 恢复一次。
  const [state, setState] = useState<PlannerState>(emptyState);
  const [tab, setTab] = useState<Tab>("plan");
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // 挂载后恢复本地数据。这是「从外部系统（localStorage）同步数据」，
  // 属于 effect 的正当用途；用 ref 保证只执行一次。
  const restored = useRef(false);
  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    setState(loadState());
    setHydrated(true);
  }, []);

  // 变更后持久化
  useEffect(() => {
    if (!hydrated) return;
    saveState(state);
  }, [state, hydrated]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  const update = useCallback((fn: (s: PlannerState) => PlannerState) => {
    setState((s) => fn(s));
  }, []);

  // ---------------- 行程 ----------------
  const setTrip = (patch: Partial<PlannerState["trip"]>) =>
    update((s) => ({ ...s, trip: { ...s.trip, ...patch } }));

  // ---------------- 日程条目 ----------------
  const [itemDraft, setItemDraft] = useState({
    title: "",
    type: "spot" as PlanItemType,
    date: "",
    time: "",
    note: "",
    placeId: "",
  });

  const addItem = () => {
    const title = itemDraft.title.trim();
    if (!title) {
      notify("请先填写行程名称");
      return;
    }
    const item: PlanItem = {
      id: uid("item"),
      title,
      type: itemDraft.type,
      date: itemDraft.date || state.trip.startDate,
      time: itemDraft.time.trim() || undefined,
      note: itemDraft.note.trim() || undefined,
      placeId: itemDraft.placeId || undefined,
      favorite: false,
      createdAt: Date.now(),
    };
    update((s) => ({ ...s, items: [...s.items, item] }));
    setItemDraft({
      title: "",
      type: itemDraft.type,
      date: itemDraft.date,
      time: "",
      note: "",
      placeId: "",
    });
    notify("已加入日程");
  };

  const patchItem = (id: string, patch: Partial<PlanItem>) =>
    update((s) => ({
      ...s,
      items: s.items.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    }));

  const removeItem = (id: string) =>
    update((s) => ({ ...s, items: s.items.filter((i) => i.id !== id) }));

  const toggleFavorite = (id: string) =>
    update((s) => ({
      ...s,
      items: s.items.map((i) =>
        i.id === id ? { ...i, favorite: !i.favorite } : i
      ),
    }));

  // ---------------- 预订 ----------------
  const [bookingDraft, setBookingDraft] = useState({
    kind: "flight" as PlanBooking["kind"],
    title: "",
    from: "",
    to: "",
    date: "",
    ref: "",
    price: "",
    note: "",
  });

  const addBooking = () => {
    const title = bookingDraft.title.trim();
    if (!title) {
      notify("请先填写名称");
      return;
    }
    const b: PlanBooking = {
      id: uid("bk"),
      kind: bookingDraft.kind,
      title,
      from: bookingDraft.from.trim() || undefined,
      to: bookingDraft.to.trim() || undefined,
      date: bookingDraft.date || undefined,
      ref: bookingDraft.ref.trim() || undefined,
      price: bookingDraft.price.trim() || undefined,
      note: bookingDraft.note.trim() || undefined,
      createdAt: Date.now(),
    };
    update((s) => ({ ...s, bookings: [b, ...s.bookings] }));
    setBookingDraft({
      kind: bookingDraft.kind,
      title: "",
      from: "",
      to: "",
      date: "",
      ref: "",
      price: "",
      note: "",
    });
    notify("已保存预订");
  };

  const patchBooking = (id: string, patch: Partial<PlanBooking>) =>
    update((s) => ({
      ...s,
      bookings: s.bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    }));

  const removeBooking = (id: string) =>
    update((s) => ({ ...s, bookings: s.bookings.filter((b) => b.id !== id) }));

  // ---------------- 清单 ----------------
  const [checkDraft, setCheckDraft] = useState({
    text: "",
    group: checklistGroups[0],
  });

  const addCheck = () => {
    const text = checkDraft.text.trim();
    if (!text) {
      notify("请先填写清单项");
      return;
    }
    const c: PlanChecklist = {
      id: uid("ck"),
      text,
      group: checkDraft.group,
      done: false,
      createdAt: Date.now(),
    };
    update((s) => ({ ...s, checklist: [...s.checklist, c] }));
    setCheckDraft({ text: "", group: checkDraft.group });
  };

  const toggleCheck = (id: string) =>
    update((s) => ({
      ...s,
      checklist: s.checklist.map((c) =>
        c.id === id ? { ...c, done: !c.done } : c
      ),
    }));

  const patchCheck = (id: string, patch: Partial<PlanChecklist>) =>
    update((s) => ({
      ...s,
      checklist: s.checklist.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));

  const removeCheck = (id: string) =>
    update((s) => ({ ...s, checklist: s.checklist.filter((c) => c.id !== id) }));

  // ---------------- 预算 ----------------
  const [budgetDraft, setBudgetDraft] = useState({
    category: budgetCategories[0],
    amount: "",
    note: "",
  });

  const addBudget = () => {
    const amount = Number(budgetDraft.amount);
    if (!amount || Number.isNaN(amount)) {
      notify("请填写有效金额");
      return;
    }
    const b: PlanBudget = {
      id: uid("bg"),
      category: budgetDraft.category,
      amount,
      note: budgetDraft.note.trim() || undefined,
      createdAt: Date.now(),
    };
    update((s) => ({ ...s, budgets: [...s.budgets, b] }));
    setBudgetDraft({ category: budgetDraft.category, amount: "", note: "" });
    notify("已记录预算");
  };

  const patchBudget = (id: string, patch: Partial<PlanBudget>) =>
    update((s) => ({
      ...s,
      budgets: s.budgets.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    }));

  const removeBudget = (id: string) =>
    update((s) => ({ ...s, budgets: s.budgets.filter((b) => b.id !== id) }));

  // ---------------- 派生数据 ----------------
  const placeById = useMemo(() => {
    const map = new Map<string, (typeof allPlaces)[number]>();
    allPlaces.forEach((p) => map.set(p.id, p));
    return map;
  }, []);

  const itemsByDate = useMemo(() => {
    const map = new Map<string, PlanItem[]>();
    state.items.forEach((i) => {
      const key = i.date || "未安排日期";
      const arr = map.get(key) ?? [];
      arr.push(i);
      map.set(key, arr);
    });
    map.forEach((arr) =>
      arr.sort((a, b) => (a.time ?? "").localeCompare(b.time ?? ""))
    );
    return map;
  }, [state.items]);

  const dates = useMemo(() => Array.from(itemsByDate.keys()).sort(), [itemsByDate]);

  const budgetTotal = useMemo(
    () => state.budgets.reduce((sum, b) => sum + b.amount, 0),
    [state.budgets]
  );

  const checkProgress = useMemo(() => {
    const total = state.checklist.length;
    const done = state.checklist.filter((c) => c.done).length;
    return { total, done, pct: total === 0 ? 0 : Math.round((done / total) * 100) };
  }, [state.checklist]);

  const daysCount = useMemo(() => {
    if (!state.trip.startDate || !state.trip.endDate) return 0;
    const a = new Date(`${state.trip.startDate}T00:00:00`);
    const b = new Date(`${state.trip.endDate}T00:00:00`);
    const diff = Math.round((b.getTime() - a.getTime()) / 86400000);
    return Number.isFinite(diff) ? diff + 1 : 0;
  }, [state.trip.startDate, state.trip.endDate]);

  // 导入导出
  const doExport = () => {
    const blob = new Blob([exportState(state)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `seoul-plan-${state.trip.startDate || "draft"}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify("已导出 JSON");
  };

  const doImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = importState(String(reader.result ?? ""));
      if (!result) {
        notify("导入失败：文件格式不正确");
        return;
      }
      setState(result);
      notify("已导入");
    };
    reader.readAsText(file);
  };

  const resetAll = () => {
    if (
      typeof window !== "undefined" &&
      !window.confirm("确定要清空全部计划数据吗？此操作不可撤销。")
    ) {
      return;
    }
    setState({ ...emptyState });
    notify("已清空");
  };

  const fillFromDate = (date: string) =>
    update((s) => ({
      ...s,
      items: s.items.map((i) => (i.date === "" ? { ...i, date } : i)),
    }));

  return (
    <div>
      {/* Tab 切换 */}
      <div
        style={{
          display: "flex",
          gap: "0.4rem",
          overflowX: "auto",
          paddingBottom: "0.5rem",
          marginBottom: "1.75rem",
          borderBottom: "1px solid var(--line)",
        }}
        role="tablist"
        aria-label="计划器分区"
      >
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            className={`chip ${tab === t.key ? "chip--active" : ""}`}
            style={{ flexShrink: 0 }}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {!hydrated ? (
        <p className="t-body" style={{ color: "var(--ink-3)" }}>
          正在读取本地计划数据…
        </p>
      ) : null}

      {/* ============ 行程概览 ============ */}
      {tab === "plan" ? (
        <div className="grid grid--2">
          <div className="panel">
            <h2 className="t-h3" style={{ marginTop: 0 }}>
              基本信息
            </h2>
            <div style={{ display: "grid", gap: "0.85rem", marginTop: "1rem" }}>
              <Field label="计划名称">
                <input
                  className="input"
                  value={state.trip.name}
                  placeholder="例如：首尔 + 釜山 5 日"
                  onChange={(e) => setTrip({ name: e.target.value })}
                />
              </Field>
              <div className="grid grid--2" style={{ gap: "0.85rem" }}>
                <Field label="出发日期">
                  <input
                    className="input"
                    type="date"
                    value={state.trip.startDate}
                    onChange={(e) => setTrip({ startDate: e.target.value })}
                  />
                </Field>
                <Field label="返程日期">
                  <input
                    className="input"
                    type="date"
                    value={state.trip.endDate}
                    min={state.trip.startDate || undefined}
                    onChange={(e) => setTrip({ endDate: e.target.value })}
                  />
                </Field>
              </div>
              <Field label="同行人">
                <input
                  className="input"
                  value={state.trip.companions}
                  placeholder="例如：2 人"
                  onChange={(e) => setTrip({ companions: e.target.value })}
                />
              </Field>
              <Field label="备注">
                <textarea
                  className="input"
                  rows={3}
                  value={state.trip.note}
                  placeholder="旅行注意事项、必去清单…"
                  onChange={(e) => setTrip({ note: e.target.value })}
                />
              </Field>
            </div>
          </div>

          <div style={{ display: "grid", gap: "1rem", alignContent: "start" }}>
            <div className="panel">
              <h3 className="t-h3" style={{ marginTop: 0 }}>
                进度概览
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "0.85rem",
                  marginTop: "1rem",
                }}
              >
                <Stat label="天数" value={daysCount ? `${daysCount} 天` : "—"} />
                <Stat label="日程条目" value={`${state.items.length}`} />
                <Stat label="收藏地点" value={`${state.items.filter((i) => i.favorite).length}`} />
                <Stat label="预订记录" value={`${state.bookings.length}`} />
                <Stat
                  label="清单完成"
                  value={`${checkProgress.done}/${checkProgress.total}`}
                />
                <Stat label="预算合计" value={`¥${budgetTotal.toLocaleString()}`} />
              </div>
            </div>

            <div className="panel">
              <h3 className="t-h3" style={{ marginTop: 0 }}>
                数据管理
              </h3>
              <p className="t-small" style={{ color: "var(--ink-3)", marginTop: "0.6rem" }}>
                所有数据只保存在这台设备的浏览器本地（localStorage），不会上传到任何服务器。换设备或清理浏览器数据会丢失，建议定期导出备份。
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                  marginTop: "1rem",
                }}
              >
                <button type="button" className="btn btn--primary btn--sm" onClick={doExport}>
                  导出 JSON
                </button>
                <label className="btn btn--ghost btn--sm" style={{ cursor: "pointer" }}>
                  导入 JSON
                  <input
                    type="file"
                    accept="application/json,.json"
                    style={{ display: "none" }}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) doImport(f);
                      e.target.value = "";
                    }}
                  />
                </label>
                <button type="button" className="btn btn--ghost btn--sm" onClick={resetAll}>
                  清空全部
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* ============ 日程安排 ============ */}
      {tab === "itinerary" ? (
        <div>
          <div className="panel" style={{ marginBottom: "1.75rem" }}>
            <h2 className="t-h3" style={{ marginTop: 0 }}>
              添加日程
            </h2>
            <div
              style={{
                display: "grid",
                gap: "0.85rem",
                marginTop: "1rem",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              }}
            >
              <Field label="行程名称">
                <input
                  className="input"
                  value={itemDraft.title}
                  placeholder="例如：景福宫 + 仁寺洞"
                  onChange={(e) =>
                    setItemDraft((d) => ({ ...d, title: e.target.value }))
                  }
                />
              </Field>
              <Field label="类型">
                <select
                  className="input"
                  value={itemDraft.type}
                  onChange={(e) =>
                    setItemDraft((d) => ({
                      ...d,
                      type: e.target.value as PlanItemType,
                    }))
                  }
                >
                  {Object.entries(itemTypeLabels).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="日期">
                <input
                  className="input"
                  type="date"
                  value={itemDraft.date}
                  onChange={(e) =>
                    setItemDraft((d) => ({ ...d, date: e.target.value }))
                  }
                />
                {/* 有出发日期、且存在未定日期的条目时，提供一键对齐 */}
                {state.trip.startDate && state.items.some((i) => !i.date) ? (
                  <button
                    type="button"
                    onClick={() => {
                      fillFromDate(state.trip.startDate);
                      notify("已把未定日期的日程设为出发当天");
                    }}
                    className="t-small"
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      font: "inherit",
                      textAlign: "left",
                      color: "var(--ink-3)",
                      cursor: "pointer",
                      textDecoration: "underline",
                      textUnderlineOffset: "2px",
                    }}
                  >
                    {state.items.filter((i) => !i.date).length} 个日程未定日期，设为出发当天
                  </button>
                ) : null}
              </Field>
              <Field label="时间（可选）">
                <input
                  className="input"
                  value={itemDraft.time}
                  placeholder="例如：上午 / 14:00"
                  onChange={(e) =>
                    setItemDraft((d) => ({ ...d, time: e.target.value }))
                  }
                />
              </Field>
              <Field label="关联站点地点（可选）">
                <select
                  className="input"
                  value={itemDraft.placeId}
                  onChange={(e) =>
                    setItemDraft((d) => ({ ...d, placeId: e.target.value }))
                  }
                >
                  <option value="">不关联</option>
                  {allPlaces.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="备注">
                <input
                  className="input"
                  value={itemDraft.note}
                  placeholder="门票、预约提醒…"
                  onChange={(e) =>
                    setItemDraft((d) => ({ ...d, note: e.target.value }))
                  }
                />
              </Field>
            </div>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              style={{ marginTop: "1rem" }}
              onClick={addItem}
            >
              加入日程
            </button>
          </div>

          {state.items.length === 0 ? (
            <div className="panel">
              <p className="t-body" style={{ margin: 0, color: "var(--ink-2)" }}>
                还没有日程条目。
              </p>
              <p className="t-small" style={{ margin: "0.6rem 0 0", color: "var(--ink-3)" }}>
                也可以在「地点探索」与「旅行分类」页找到想去的地方，加入这里排成每天的行程。
              </p>
            </div>
          ) : (
            <div style={{ display: "grid", gap: "1.25rem" }}>
              {dates.map((date) => (
                <div key={date}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      gap: "0.75rem",
                      marginBottom: "0.75rem",
                    }}
                  >
                    <h3 className="t-h3" style={{ margin: 0 }}>
                      {date}
                    </h3>
                    <span className="t-small" style={{ color: "var(--ink-4)" }}>
                      {itemsByDate.get(date)?.length ?? 0} 项
                    </span>
                  </div>
                  <div className="grid grid--2">
                    {(itemsByDate.get(date) ?? []).map((item) => {
                      const place = item.placeId ? placeById.get(item.placeId) : undefined;
                      return (
                        <article key={item.id} className="card">
                          <div className="card__body">
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                justifyContent: "space-between",
                                gap: "0.75rem",
                              }}
                            >
                              <div style={{ minWidth: 0 }}>
                                <div
                                  style={{
                                    display: "flex",
                                    gap: "0.4rem",
                                    flexWrap: "wrap",
                                    marginBottom: "0.5rem",
                                  }}
                                >
                                  <span className="tag">
                                    {itemTypeLabels[item.type]}
                                  </span>
                                  {item.time ? <span className="tag">{item.time}</span> : null}
                                </div>
                                <h4 className="card__title" style={{ margin: 0, fontSize: "1rem" }}>
                                  {item.title}
                                </h4>
                              </div>
                              <button
                                type="button"
                                aria-label={item.favorite ? "取消收藏" : "收藏"}
                                onClick={() => toggleFavorite(item.id)}
                                style={{
                                  flexShrink: 0,
                                  background: "none",
                                  border: "1px solid var(--line)",
                                  borderRadius: "999px",
                                  width: "2rem",
                                  height: "2rem",
                                  cursor: "pointer",
                                  fontSize: "0.9rem",
                                  color: item.favorite ? "var(--accent)" : "var(--ink-4)",
                                }}
                              >
                                {item.favorite ? "★" : "☆"}
                              </button>
                            </div>

                            {item.note ? (
                              <p
                                className="t-small"
                                style={{ margin: "0.7rem 0 0", color: "var(--ink-2)" }}
                              >
                                {item.note}
                              </p>
                            ) : null}

                            {place ? (
                              <a
                                href={placeHref(place.id)}
                                className="t-small"
                                style={{
                                  display: "inline-block",
                                  marginTop: "0.6rem",
                                  color: "var(--accent)",
                                }}
                              >
                                站点地点：{place.name} →
                              </a>
                            ) : null}

                            <div
                              style={{
                                display: "flex",
                                gap: "0.5rem",
                                marginTop: "0.9rem",
                                paddingTop: "0.8rem",
                                borderTop: "1px solid var(--line)",
                              }}
                            >
                              <button
                                type="button"
                                className="btn btn--ghost btn--sm"
                                onClick={() => {
                                  const t = window.prompt("修改名称", item.title);
                                  if (t !== null && t.trim())
                                    patchItem(item.id, { title: t.trim() });
                                }}
                              >
                                重命名
                              </button>
                              <button
                                type="button"
                                className="btn btn--ghost btn--sm"
                                onClick={() => {
                                  const d = window.prompt("修改日期 (YYYY-MM-DD)", item.date);
                                  if (d !== null && d.trim())
                                    patchItem(item.id, { date: d.trim() });
                                }}
                              >
                                改日期
                              </button>
                              <button
                                type="button"
                                className="btn btn--ghost btn--sm"
                                style={{ color: "#a3422f" }}
                                onClick={() => removeItem(item.id)}
                              >
                                删除
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : null}

      {/* ============ 机票住宿 ============ */}
      {tab === "bookings" ? (
        <div>
          <div className="panel" style={{ marginBottom: "1.75rem" }}>
            <h2 className="t-h3" style={{ marginTop: 0 }}>
              添加预订
            </h2>
            <div
              style={{
                display: "grid",
                gap: "0.85rem",
                marginTop: "1rem",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              }}
            >
              <Field label="类型">
                <select
                  className="input"
                  value={bookingDraft.kind}
                  onChange={(e) =>
                    setBookingDraft((d) => ({
                      ...d,
                      kind: e.target.value as PlanBooking["kind"],
                    }))
                  }
                >
                  <option value="flight">机票</option>
                  <option value="stay">住宿</option>
                  <option value="other">其他</option>
                </select>
              </Field>
              <Field label="名称">
                <input
                  className="input"
                  value={bookingDraft.title}
                  placeholder="航班号 / 酒店名"
                  onChange={(e) =>
                    setBookingDraft((d) => ({ ...d, title: e.target.value }))
                  }
                />
              </Field>
              <Field label="出发地 / 位置">
                <input
                  className="input"
                  value={bookingDraft.from}
                  placeholder="出发地 / 酒店地址"
                  onChange={(e) =>
                    setBookingDraft((d) => ({ ...d, from: e.target.value }))
                  }
                />
              </Field>
              <Field label="目的地 / 房型">
                <input
                  className="input"
                  value={bookingDraft.to}
                  onChange={(e) =>
                    setBookingDraft((d) => ({ ...d, to: e.target.value }))
                  }
                />
              </Field>
              <Field label="日期">
                <input
                  className="input"
                  type="date"
                  value={bookingDraft.date}
                  onChange={(e) =>
                    setBookingDraft((d) => ({ ...d, date: e.target.value }))
                  }
                />
              </Field>
              <Field label="预订号">
                <input
                  className="input"
                  value={bookingDraft.ref}
                  onChange={(e) =>
                    setBookingDraft((d) => ({ ...d, ref: e.target.value }))
                  }
                />
              </Field>
              <Field label="价格">
                <input
                  className="input"
                  value={bookingDraft.price}
                  placeholder="例如：¥1200"
                  onChange={(e) =>
                    setBookingDraft((d) => ({ ...d, price: e.target.value }))
                  }
                />
              </Field>
              <Field label="备注">
                <input
                  className="input"
                  value={bookingDraft.note}
                  onChange={(e) =>
                    setBookingDraft((d) => ({ ...d, note: e.target.value }))
                  }
                />
              </Field>
            </div>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              style={{ marginTop: "1rem" }}
              onClick={addBooking}
            >
              保存预订
            </button>
          </div>

          {state.bookings.length === 0 ? (
            <div className="panel">
              <p className="t-body" style={{ margin: 0, color: "var(--ink-2)" }}>
                还没有预订记录。把航班与酒店信息记下来，出行前不用翻邮件。
              </p>
            </div>
          ) : (
            <div className="grid grid--2">
              {state.bookings.map((b) => (
                <article key={b.id} className="card">
                  <div className="card__body">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        justifyContent: "space-between",
                        gap: "0.75rem",
                      }}
                    >
                      <span className="tag">
                        {b.kind === "flight"
                          ? "机票"
                          : b.kind === "stay"
                            ? "住宿"
                            : "其他"}
                      </span>
                      {b.price ? (
                        <span className="t-small" style={{ color: "var(--accent)" }}>
                          {b.price}
                        </span>
                      ) : null}
                    </div>
                    <h4 className="card__title" style={{ margin: "0.7rem 0 0", fontSize: "1rem" }}>
                      {b.title}
                    </h4>
                    {(b.from || b.to) ? (
                      <p
                        className="t-small"
                        style={{ margin: "0.45rem 0 0", color: "var(--ink-2)" }}
                      >
                        {b.from}
                        {b.from && b.to ? " → " : ""}
                        {b.to}
                      </p>
                    ) : null}
                    <dl
                      style={{
                        margin: "0.9rem 0 0",
                        display: "grid",
                        gap: "0.4rem",
                        fontSize: "0.8125rem",
                      }}
                    >
                      {b.date ? (
                        <div>
                          <dt className="t-small" style={{ color: "var(--ink-4)", fontSize: "0.7rem" }}>
                            日期
                          </dt>
                          <dd style={{ margin: "0.1rem 0 0", color: "var(--ink-2)" }}>
                            {b.date}
                          </dd>
                        </div>
                      ) : null}
                      {b.ref ? (
                        <div>
                          <dt className="t-small" style={{ color: "var(--ink-4)", fontSize: "0.7rem" }}>
                            预订号
                          </dt>
                          <dd style={{ margin: "0.1rem 0 0", color: "var(--ink-2)" }}>
                            {b.ref}
                          </dd>
                        </div>
                      ) : null}
                      {b.note ? (
                        <div>
                          <dt className="t-small" style={{ color: "var(--ink-4)", fontSize: "0.7rem" }}>
                            备注
                          </dt>
                          <dd style={{ margin: "0.1rem 0 0", color: "var(--ink-2)" }}>
                            {b.note}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                    <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.9rem" }}>
                      <button
                        type="button"
                        className="btn btn--ghost btn--sm"
                        onClick={() => {
                          const p = window.prompt("修改价格", b.price ?? "");
                          if (p !== null) patchBooking(b.id, { price: p });
                        }}
                      >
                        改价格
                      </button>
                      <button
                        type="button"
                        className="btn btn--ghost btn--sm"
                        onClick={() => {
                          const n = window.prompt("修改备注", b.note ?? "");
                          if (n !== null) patchBooking(b.id, { note: n });
                        }}
                      >
                        改备注
                      </button>
                      <button
                        type="button"
                        className="btn btn--ghost btn--sm"
                        style={{ color: "#a3422f" }}
                        onClick={() => removeBooking(b.id)}
                      >
                        删除
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      ) : null}

      {/* ============ 出行清单 ============ */}
      {tab === "checklist" ? (
        <div>
          <div className="panel" style={{ marginBottom: "1.75rem" }}>
            <h2 className="t-h3" style={{ marginTop: 0 }}>
              添加清单项
            </h2>
            <div
              style={{
                display: "grid",
                gap: "0.85rem",
                marginTop: "1rem",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              }}
            >
              <Field label="内容">
                <input
                  className="input"
                  value={checkDraft.text}
                  placeholder="例如：护照、转换插头、常用药"
                  onChange={(e) => setCheckDraft((d) => ({ ...d, text: e.target.value }))}
                />
              </Field>
              <Field label="分类">
                <select
                  className="input"
                  value={checkDraft.group}
                  onChange={(e) => setCheckDraft((d) => ({ ...d, group: e.target.value }))}
                >
                  {checklistGroups.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              style={{ marginTop: "1rem" }}
              onClick={addCheck}
            >
              添加
            </button>

            {state.checklist.length > 0 ? (
              <div style={{ marginTop: "1.25rem" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.75rem",
                    color: "var(--ink-3)",
                    marginBottom: "0.4rem",
                  }}
                >
                  <span>
                    {checkProgress.done} / {checkProgress.total} 已完成
                  </span>
                  <span>{checkProgress.pct}%</span>
                </div>
                <div
                  style={{
                    height: "6px",
                    background: "var(--sand)",
                    borderRadius: "999px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${checkProgress.pct}%`,
                      height: "100%",
                      background: "var(--accent)",
                      transition: "width 0.25s ease",
                    }}
                  />
                </div>
              </div>
            ) : null}
          </div>

          {state.checklist.length === 0 ? (
            <div className="panel">
              <p className="t-body" style={{ margin: 0, color: "var(--ink-2)" }}>
                清单是空的。证件、转换插头、常用药是最容易忘的三样。
              </p>
            </div>
          ) : (
            <div style={{ display: "grid", gap: "1rem" }}>
              {checklistGroups
                .map((g) => ({
                  group: g,
                  items: state.checklist.filter((c) => c.group === g),
                }))
                .filter((x) => x.items.length > 0)
                .map((x) => (
                  <div key={x.group} className="panel">
                    <h3 className="t-h3" style={{ marginTop: 0 }}>
                      {x.group}
                      <span
                        className="t-small"
                        style={{ color: "var(--ink-4)", marginLeft: "0.5rem" }}
                      >
                        {x.items.filter((i) => i.done).length}/{x.items.length}
                      </span>
                    </h3>
                    <div style={{ display: "grid", gap: "0.55rem", marginTop: "0.9rem" }}>
                      {x.items.map((c) => (
                        <div
                          key={c.id}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.65rem",
                            padding: "0.5rem 0",
                            borderBottom: "1px solid var(--line)",
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={c.done}
                            onChange={() => toggleCheck(c.id)}
                            aria-label={c.text}
                            style={{ width: "1rem", height: "1rem", accentColor: "var(--accent)" }}
                          />
                          <span
                            style={{
                              flex: 1,
                              fontSize: "0.875rem",
                              color: c.done ? "var(--ink-4)" : "var(--ink-2)",
                              textDecoration: c.done ? "line-through" : "none",
                            }}
                          >
                            {c.text}
                          </span>
                          <button
                            type="button"
                            className="btn btn--ghost btn--sm"
                            onClick={() => {
                              const t = window.prompt("修改内容", c.text);
                              if (t !== null && t.trim())
                                patchCheck(c.id, { text: t.trim() });
                            }}
                          >
                            编辑
                          </button>
                          <button
                            type="button"
                            className="btn btn--ghost btn--sm"
                            style={{ color: "#a3422f" }}
                            onClick={() => removeCheck(c.id)}
                          >
                            删除
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      ) : null}

      {/* ============ 预算 ============ */}
      {tab === "budget" ? (
        <div>
          <div className="panel" style={{ marginBottom: "1.75rem" }}>
            <h2 className="t-h3" style={{ marginTop: 0 }}>
              记录预算
            </h2>
            <div
              style={{
                display: "grid",
                gap: "0.85rem",
                marginTop: "1rem",
                gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
              }}
            >
              <Field label="类别">
                <select
                  className="input"
                  value={budgetDraft.category}
                  onChange={(e) =>
                    setBudgetDraft((d) => ({ ...d, category: e.target.value }))
                  }
                >
                  {budgetCategories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="金额（元）">
                <input
                  className="input"
                  type="number"
                  min="0"
                  step="1"
                  value={budgetDraft.amount}
                  placeholder="0"
                  onChange={(e) =>
                    setBudgetDraft((d) => ({ ...d, amount: e.target.value }))
                  }
                />
              </Field>
              <Field label="备注">
                <input
                  className="input"
                  value={budgetDraft.note}
                  placeholder="例如：往返机票"
                  onChange={(e) =>
                    setBudgetDraft((d) => ({ ...d, note: e.target.value }))
                  }
                />
              </Field>
            </div>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              style={{ marginTop: "1rem" }}
              onClick={addBudget}
            >
              记录
            </button>
          </div>

          {state.budgets.length === 0 ? (
            <div className="panel">
              <p className="t-body" style={{ margin: 0, color: "var(--ink-2)" }}>
                还没有预算记录。
              </p>
              <p className="t-small" style={{ margin: "0.6rem 0 0", color: "var(--ink-3)" }}>
                这里只做你自己的记账，不含任何官方价格估算——机票与住宿价格随日期浮动，实际数字以预订页面为准。
              </p>
            </div>
          ) : (
            <>
              <div className="panel" style={{ marginBottom: "1rem" }}>
                <h3 className="t-h3" style={{ marginTop: 0 }}>
                  合计
                  <span style={{ color: "var(--accent)", marginLeft: "0.5rem" }}>
                    ¥{budgetTotal.toLocaleString()}
                  </span>
                </h3>
                <div
                  style={{
                    display: "grid",
                    gap: "0.55rem",
                    marginTop: "1rem",
                  }}
                >
                  {budgetCategories
                    .map((c) => ({
                      cat: c,
                      sum: state.budgets
                        .filter((b) => b.category === c)
                        .reduce((s, b) => s + b.amount, 0),
                    }))
                    .filter((x) => x.sum > 0)
                    .map((x) => (
                      <div key={x.cat}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: "0.8125rem",
                            marginBottom: "0.25rem",
                          }}
                        >
                          <span style={{ color: "var(--ink-2)" }}>{x.cat}</span>
                          <span style={{ color: "var(--ink)" }}>
                            ¥{x.sum.toLocaleString()}
                          </span>
                        </div>
                        <div
                          style={{
                            height: "5px",
                            background: "var(--sand)",
                            borderRadius: "999px",
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              width: `${budgetTotal ? (x.sum / budgetTotal) * 100 : 0}%`,
                              height: "100%",
                              background: "var(--accent)",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <div className="grid grid--2">
                {state.budgets.map((b) => (
                  <article key={b.id} className="card">
                    <div className="card__body">
                      <div
                        style={{
                          display: "flex",
                          alignItems: "baseline",
                          justifyContent: "space-between",
                          gap: "0.75rem",
                        }}
                      >
                        <span className="tag">{b.category}</span>
                        <span style={{ fontSize: "1rem", color: "var(--ink)" }}>
                          ¥{b.amount.toLocaleString()}
                        </span>
                      </div>
                      {b.note ? (
                        <p
                          className="t-small"
                          style={{ margin: "0.7rem 0 0", color: "var(--ink-2)" }}
                        >
                          {b.note}
                        </p>
                      ) : null}
                      <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.9rem" }}>
                        <button
                          type="button"
                          className="btn btn--ghost btn--sm"
                          onClick={() => {
                            const v = window.prompt("修改金额", String(b.amount));
                            const n = Number(v);
                            if (v !== null && !Number.isNaN(n) && n >= 0)
                              patchBudget(b.id, { amount: n });
                          }}
                        >
                          改金额
                        </button>
                        <button
                          type="button"
                          className="btn btn--ghost btn--sm"
                          style={{ color: "#a3422f" }}
                          onClick={() => removeBudget(b.id)}
                        >
                          删除
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      ) : null}

      {/* Toast */}
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: "fixed",
            left: "50%",
            bottom: "1.5rem",
            transform: "translateX(-50%)",
            background: "var(--ink)",
            color: "#fff",
            padding: "0.65rem 1.1rem",
            borderRadius: "999px",
            fontSize: "0.8125rem",
            zIndex: 100,
            boxShadow: "var(--shadow-lg)",
          }}
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        background: "var(--sand)",
        borderRadius: "var(--radius-lg)",
        padding: "0.75rem 0.85rem",
      }}
    >
      <div className="t-small" style={{ color: "var(--ink-4)", fontSize: "0.7rem" }}>
        {label}
      </div>
      <div
        style={{
          fontSize: "1.125rem",
          color: "var(--ink)",
          marginTop: "0.2rem",
          fontWeight: 600,
        }}
      >
        {value}
      </div>
    </div>
  );
}
