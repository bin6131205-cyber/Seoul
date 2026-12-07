"use client";

import { useMemo, useState } from "react";
import PlaceCard from "./PlaceCard";
import EmptyState from "./EmptyState";
import type { Place } from "@/data/types";
import { searchPlaces } from "@/data/places";
import { getCategory } from "@/data/categories";
import { getRegion } from "@/data/regions";

interface PlaceGridProps {
  places: Place[];
  /** 显示分类筛选 */
  showCategoryFilter?: boolean;
  /** 显示地区筛选 */
  showRegionFilter?: boolean;
  /** 列数 */
  columns?: 2 | 3 | 4;
  /** 初始每页显示数量，超出的通过“显示更多”展开 */
  pageSize?: number;
  placeholder?: string;
  emptyTitle?: string;
}

/**
 * 带搜索与筛选的地点网格。
 * 数据在构建时内联，交互完全在前端完成，静态导出可用。
 */
export default function PlaceGrid({
  places,
  showCategoryFilter = true,
  showRegionFilter = false,
  columns = 3,
  pageSize = 12,
  placeholder = "搜索地点名称、关键词",
  emptyTitle = "没有找到匹配的地点",
}: PlaceGridProps) {
  const [keyword, setKeyword] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeRegion, setActiveRegion] = useState<string>("all");
  const [visible, setVisible] = useState(pageSize);

  /** 只显示数据中实际存在的分类 */
  const categoryOptions = useMemo(() => {
    const set = new Set(places.map((p) => p.category));
    return Array.from(set);
  }, [places]);

  const regionOptions = useMemo(() => {
    const set = new Set(places.map((p) => p.region));
    return Array.from(set);
  }, [places]);

  const filtered = useMemo(() => {
    let list = places;
    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (activeRegion !== "all") {
      list = list.filter((p) => p.region === activeRegion);
    }
    return searchPlaces(list, keyword);
  }, [places, activeCategory, activeRegion, keyword]);

  const shown = filtered.slice(0, visible);
  const reset = () => {
    setKeyword("");
    setActiveCategory("all");
    setActiveRegion("all");
    setVisible(pageSize);
  };

  return (
    <div>
      <div style={{ display: "grid", gap: "0.85rem", marginBottom: "1.75rem" }}>
        <div style={{ position: "relative" }}>
          <input
            className="input"
            type="search"
            value={keyword}
            placeholder={placeholder}
            aria-label={placeholder}
            onChange={(e) => {
              setKeyword(e.target.value);
              setVisible(pageSize);
            }}
            style={{ paddingLeft: "2.4rem" }}
          />
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "0.9rem",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--ink-4)",
              fontSize: "0.875rem",
            }}
          >
            ⌕
          </span>
        </div>

        {showCategoryFilter && categoryOptions.length > 1 ? (
          <div
            style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}
            role="group"
            aria-label="按分类筛选"
          >
            <button
              type="button"
              className={`chip ${activeCategory === "all" ? "chip--active" : ""}`}
              onClick={() => {
                setActiveCategory("all");
                setVisible(pageSize);
              }}
            >
              全部
            </button>
            {categoryOptions.map((slug) => {
              const cat = getCategory(slug);
              return (
                <button
                  key={slug}
                  type="button"
                  className={`chip ${activeCategory === slug ? "chip--active" : ""}`}
                  onClick={() => {
                    setActiveCategory(slug);
                    setVisible(pageSize);
                  }}
                >
                  {cat?.name ?? slug}
                </button>
              );
            })}
          </div>
        ) : null}

        {showRegionFilter && regionOptions.length > 1 ? (
          <div
            style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}
            role="group"
            aria-label="按地区筛选"
          >
            <button
              type="button"
              className={`chip ${activeRegion === "all" ? "chip--active" : ""}`}
              onClick={() => {
                setActiveRegion("all");
                setVisible(pageSize);
              }}
            >
              全部地区
            </button>
            {regionOptions.map((slug) => {
              const r = getRegion(slug);
              return (
                <button
                  key={slug}
                  type="button"
                  className={`chip ${activeRegion === slug ? "chip--active" : ""}`}
                  onClick={() => {
                    setActiveRegion(slug);
                    setVisible(pageSize);
                  }}
                >
                  {r?.name ?? slug}
                </button>
              );
            })}
          </div>
        ) : null}

        <p className="t-small" style={{ margin: 0 }}>
          共 {filtered.length} 个地点
          {keyword ? ` · 关键词「${keyword}」` : ""}
        </p>
      </div>

      {shown.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description="试试更换关键词，或清除筛选条件。"
          actionLabel="清除筛选"
          onAction={reset}
        />
      ) : (
        <>
          <div className={`grid grid--${columns}`}>
            {shown.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>

          {filtered.length > shown.length ? (
            <div style={{ textAlign: "center", marginTop: "2.25rem" }}>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setVisible((v) => v + pageSize)}
              >
                显示更多（剩余 {filtered.length - shown.length}）
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
