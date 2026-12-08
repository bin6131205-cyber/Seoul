"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { navItems } from "@/lib/nav";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // 路由变化时关闭移动端菜单。
  // 用「渲染期检测路径变化」代替 useEffect + setState，
  // 避免多一次渲染，也符合 React 对 effect 的定位（同步外部系统）。
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(255,255,255,0.94)",
        backdropFilter: "saturate(180%) blur(12px)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div
        className="shell"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          minHeight: "4.25rem",
        }}
      >
        <Link
          href="/"
          style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            color: "var(--ink)",
            display: "flex",
            alignItems: "baseline",
            gap: "0.1rem",
          }}
        >
          {SITE.name}
          <span style={{ color: "var(--accent)" }}>.</span>
        </Link>

        {/* 桌面导航 */}
        <nav
          style={{
            display: "none",
            alignItems: "center",
            gap: "0.15rem",
          }}
          className="nav-desktop"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                fontSize: "0.8125rem",
                padding: "0.45rem 0.7rem",
                borderRadius: "999px",
                color: isActive(item.href) ? "var(--ink)" : "var(--ink-3)",
                background: isActive(item.href) ? "var(--sand)" : "transparent",
                fontWeight: isActive(item.href) ? 550 : 400,
                transition: "all 0.18s ease",
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* 移动端按钮 */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "关闭菜单" : "打开菜单"}
          aria-expanded={open}
          style={{
            display: "grid",
            placeItems: "center",
            width: "2.5rem",
            height: "2.5rem",
            borderRadius: "999px",
            border: "1px solid var(--line)",
            background: "var(--paper)",
          }}
          className="nav-toggle"
        >
          <span style={{ display: "grid", gap: "4px" }}>
            <span
              style={{
                width: "15px",
                height: "1.5px",
                background: "var(--ink)",
                transition: "transform 0.22s ease",
                transform: open ? "translateY(5.5px) rotate(45deg)" : "none",
              }}
            />
            <span
              style={{
                width: "15px",
                height: "1.5px",
                background: "var(--ink)",
                transition: "opacity 0.22s ease",
                opacity: open ? 0 : 1,
              }}
            />
            <span
              style={{
                width: "15px",
                height: "1.5px",
                background: "var(--ink)",
                transition: "transform 0.22s ease",
                transform: open ? "translateY(-5.5px) rotate(-45deg)" : "none",
              }}
            />
          </span>
        </button>
      </div>

      {/* 移动端菜单 */}
      {open ? (
        <div
          style={{
            borderTop: "1px solid var(--line)",
            background: "var(--paper)",
            maxHeight: "calc(100vh - 4.25rem)",
            overflowY: "auto",
          }}
        >
          <nav className="shell" style={{ paddingBlock: "0.75rem" }}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.8rem 0.25rem",
                  borderBottom: "1px solid var(--line)",
                  fontSize: "0.9375rem",
                  color: isActive(item.href) ? "var(--accent-dark)" : "var(--ink-2)",
                  fontWeight: isActive(item.href) ? 600 : 400,
                }}
              >
                {item.label}
                <span style={{ color: "var(--ink-4)", fontSize: "0.875rem" }}>
                  →
                </span>
              </Link>
            ))}
          </nav>
        </div>
      ) : null}

      <style jsx>{`
        @media (min-width: 1024px) {
          .nav-desktop {
            display: flex !important;
          }
          .nav-toggle {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
