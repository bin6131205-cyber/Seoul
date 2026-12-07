"use client";

import { useMemo, useState } from "react";
import { toolSites, toolCategories } from "@/data/tools";

export default function ToolsExplorer() {
  const [keyword, setKeyword] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    let list = toolSites;
    if (activeCategory !== "all") {
      list = list.filter((t) => t.category === activeCategory);
    }
    const kw = keyword.trim().toLowerCase();
    if (kw) {
      list = list.filter((t) =>
        [t.name, t.purpose, t.description, t.category, t.url]
          .join(" ")
          .toLowerCase()
          .includes(kw)
      );
    }
    return list;
  }, [keyword, activeCategory]);

  return (
    <div>
      <div style={{ display: "grid", gap: "0.85rem", marginBottom: "1.75rem" }}>
        <div style={{ position: "relative" }}>
          <input
            className="input"
            type="search"
            value={keyword}
            placeholder="搜索网站名称或用途"
            aria-label="搜索网站名称或用途"
            onChange={(e) => setKeyword(e.target.value)}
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

        <div
          style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}
          role="group"
          aria-label="按分类筛选"
        >
          <button
            type="button"
            className={`chip ${activeCategory === "all" ? "chip--active" : ""}`}
            onClick={() => setActiveCategory("all")}
          >
            全部
          </button>
          {toolCategories.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip ${activeCategory === c ? "chip--active" : ""}`}
              onClick={() => setActiveCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="t-small" style={{ margin: 0 }}>
          共 {filtered.length} 个网站
          {keyword ? ` · 关键词「${keyword}」` : ""}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="panel">
          <p className="t-body" style={{ margin: 0, color: "var(--ink-2)" }}>
            没有找到匹配的网站。
          </p>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            style={{ marginTop: "1rem" }}
            onClick={() => {
              setKeyword("");
              setActiveCategory("all");
            }}
          >
            清除筛选
          </button>
        </div>
      ) : (
        <div className="grid grid--3">
          {filtered.map((t) => (
            <a
              key={t.id}
              href={t.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card card--hover"
              style={{ display: "flex", flexDirection: "column" }}
            >
              <div className="card__body" style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    gap: "0.5rem",
                  }}
                >
                  <h3
                    className="card__title"
                    style={{ margin: 0, fontSize: "1.0625rem" }}
                  >
                    {t.name}
                  </h3>
                  <span
                    className="t-small"
                    style={{ fontSize: "0.7rem", color: "var(--ink-4)", flexShrink: 0 }}
                  >
                    {t.category}
                  </span>
                </div>
                <p
                  className="t-small"
                  style={{ margin: "0.35rem 0 0", color: "var(--accent)" }}
                >
                  {t.purpose}
                </p>
                <p
                  className="card__desc"
                  style={{ marginTop: "0.7rem", fontSize: "0.8125rem" }}
                >
                  {t.description}
                </p>
                <p
                  className="t-small"
                  style={{
                    marginTop: "0.9rem",
                    color: "var(--ink-4)",
                    wordBreak: "break-all",
                    fontSize: "0.68rem",
                  }}
                >
                  {t.url.replace(/^https?:\/\//, "")}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
