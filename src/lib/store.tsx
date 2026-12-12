'use client';

import React, {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
} from 'react';
import type { FavoriteItem, PlanIdea, TravelPlan } from '@/lib/types';
import { defaultPackingList } from '@/data/checklist';
import { pullPlan, pushPlan, syncConfigured, type SyncPlanRow } from '@/lib/supabase';

const PLANS_KEY = 'seoul:plans:v1';
const FAVS_KEY = 'seoul:favorites:v1';
const AUTHOR_KEY = 'seoul:author:v1';

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function token(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID().replaceAll('-', '');
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export interface PlanInput {
  title?: string;
  departDate: string;
  returnDate: string;
  origin: string;
  destination: string;
  travelers: string[];
  budget: number;
  note?: string;
  author: string;
}

export interface AppContextValue {
  plans: TravelPlan[];
  favorites: FavoriteItem[];
  author: string;
  setAuthor: (v: string) => void;
  ready: boolean;
  syncEnabled: boolean;
  lastSyncError: string | null;
  createPlan: (input: PlanInput) => TravelPlan;
  updatePlan: (id: string, updater: (p: TravelPlan) => TravelPlan) => void;
  deletePlan: (id: string) => void;
  getPlan: (id: string) => TravelPlan | undefined;
  addIdea: (planId: string, text: string, author: string) => void;
  toggleFavorite: (item: Omit<FavoriteItem, 'addedAt'>) => void;
  isFavorite: (id: string) => boolean;
  importSharedPlan: (shareToken: string) => Promise<TravelPlan | null>;
  syncPlanNow: (id: string) => Promise<void>;
  buildShareUrl: (shareToken: string) => string;
  toast: string | null;
  notify: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [plans, setPlans] = useState<TravelPlan[]>([]);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [author, setAuthorState] = useState('我');
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [lastSyncError, setLastSyncError] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingSync = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  useEffect(() => {
    setPlans(readJson<TravelPlan[]>(PLANS_KEY, []));
    setFavorites(readJson<FavoriteItem[]>(FAVS_KEY, []));
    setAuthorState(readJson<string>(AUTHOR_KEY, '我'));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { window.localStorage.setItem(PLANS_KEY, JSON.stringify(plans)); } catch { /* quota */ }
  }, [plans, ready]);

  useEffect(() => {
    if (!ready) return;
    try { window.localStorage.setItem(FAVS_KEY, JSON.stringify(favorites)); } catch { /* quota */ }
  }, [favorites, ready]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const setAuthor = useCallback((v: string) => {
    setAuthorState(v);
    try { window.localStorage.setItem(AUTHOR_KEY, v); } catch { /* ignore */ }
  }, []);

  const scheduleSync = useCallback((plan: TravelPlan) => {
    if (!syncConfigured || !plan.shareToken) return;
    if (pendingSync.current[plan.id]) clearTimeout(pendingSync.current[plan.id]);
    pendingSync.current[plan.id] = setTimeout(async () => {
      const row: SyncPlanRow = {
        share_token: plan.shareToken,
        data: plan,
        created_by: plan.ownerKey,
        updated_at: plan.updatedAt,
      };
      const result = await pushPlan(row);
      setLastSyncError(result.ok ? null : result.error || null);
    }, 700);
  }, []);

  const createPlan = useCallback((input: PlanInput): TravelPlan => {
    const now = new Date().toISOString();
    const id = token();
    const plan: TravelPlan = {
      id,
      title: input.title || `${input.destination === 'busan' ? '釜山' : '首尔'}之旅`,
      departDate: input.departDate,
      returnDate: input.returnDate,
      origin: input.origin,
      destination: input.destination,
      travelers: input.travelers,
      budget: input.budget,
      note: input.note || '',
      createdAt: now,
      updatedAt: now,
      ownerKey: input.author || '我',
      shareToken: token(),
      archived: false,
      itinerary: [],
      flights: [],
      hotels: [],
      expenses: [],
      shopping: [],
      packing: defaultPackingList(id),
      ideas: [],
    };
    setPlans((prev) => [plan, ...prev]);
    scheduleSync(plan);
    notify('旅行计划已创建');
    return plan;
  }, [notify, scheduleSync]);

  const updatePlan = useCallback((id: string, updater: (p: TravelPlan) => TravelPlan) => {
    setPlans((prev) => prev.map((p) => {
      if (p.id !== id) return p;
      const next = { ...updater(p), updatedAt: new Date().toISOString() };
      scheduleSync(next);
      return next;
    }));
  }, [scheduleSync]);

  const deletePlan = useCallback((id: string) => {
    setPlans((prev) => prev.filter((p) => p.id !== id));
    notify('已删除旅行计划（本地）');
  }, [notify]);

  const getPlan = useCallback((id: string) => plans.find((p) => p.id === id), [plans]);

  const addIdea = useCallback((planId: string, text: string, who: string) => {
    const idea: PlanIdea = {
      id: token(),
      author: who || '我',
      text,
      updatedAt: new Date().toISOString(),
    };
    updatePlan(planId, (p) => ({ ...p, ideas: [...p.ideas, idea] }));
  }, [updatePlan]);

  const toggleFavorite = useCallback((item: Omit<FavoriteItem, 'addedAt'>) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === item.id);
      if (exists) return prev.filter((f) => f.id !== item.id);
      return [{ ...item, addedAt: new Date().toISOString() }, ...prev];
    });
  }, []);

  const isFavorite = useCallback((id: string) => favorites.some((f) => f.id === id), [favorites]);

  const importSharedPlan = useCallback(async (shareToken: string): Promise<TravelPlan | null> => {
    const local = plans.find((p) => p.shareToken === shareToken);
    if (local) return local;
    const remote = await pullPlan(shareToken);
    if (!remote) return null;
    const data = remote.data as TravelPlan;
    const plan: TravelPlan = {
      ...data,
      updatedAt: remote.updated_at || data.updatedAt,
      shareToken,
    };
    setPlans((prev) => (prev.some((p) => p.id === plan.id)
      ? prev.map((p) => (p.id === plan.id ? plan : p))
      : [plan, ...prev]));
    notify('已载入共享的旅行计划');
    return plan;
  }, [plans, notify]);

  const syncPlanNow = useCallback(async (id: string) => {
    const plan = plans.find((p) => p.id === id);
    if (!plan) return;
    if (!syncConfigured) {
      setLastSyncError('尚未配置云端同步');
      notify('尚未配置云端同步，计划仅保存在本机');
      return;
    }
    if (!plan.shareToken) {
      setLastSyncError('该计划未开启分享');
      return;
    }
    const result = await pushPlan({
      share_token: plan.shareToken,
      data: plan,
      created_by: plan.ownerKey,
      updated_at: plan.updatedAt,
    });
    setLastSyncError(result.ok ? null : result.error || null);
    notify(result.ok ? '已同步到云端' : `同步失败：${result.error}`);
  }, [plans, notify]);

  const buildShareUrl = useCallback((shareToken: string) => {
    const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return `${origin}${base}/plan/?share=${encodeURIComponent(shareToken)}`;
  }, []);

  const value = useMemo<AppContextValue>(() => ({
    plans, favorites, author, setAuthor, ready,
    syncEnabled: syncConfigured,
    lastSyncError,
    createPlan, updatePlan, deletePlan, getPlan, addIdea,
    toggleFavorite, isFavorite, importSharedPlan, syncPlanNow,
    buildShareUrl, toast, notify,
  }), [
    plans, favorites, author, setAuthor, ready, lastSyncError, createPlan,
    updatePlan, deletePlan, getPlan, addIdea, toggleFavorite, isFavorite,
    importSharedPlan, syncPlanNow, buildShareUrl, toast, notify,
  ]);

  return (
    <AppContext.Provider value={value}>
      {children}
      {toast && <div className="toast" role="status">{toast}</div>}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
