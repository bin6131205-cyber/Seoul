'use client';

import { useApp } from '@/lib/store';
import type { FavoriteItem } from '@/lib/types';

export default function FavoriteButton({ item, compact = false }: {
  item: Omit<FavoriteItem, 'addedAt'>;
  compact?: boolean;
}) {
  const { isFavorite, toggleFavorite, notify } = useApp();
  const active = isFavorite(item.id);
  return (
    <button
      type="button"
      className={`btn ${compact ? 'btn-icon' : ''} ${active ? 'btn-secondary' : 'btn-ghost'} btn-sm`}
      aria-pressed={active}
      onClick={() => {
        toggleFavorite(item);
        notify(active ? '已取消收藏' : '已加入收藏夹');
      }}
    >
      {active ? '★ 已收藏' : '☆ 收藏'}
    </button>
  );
}
