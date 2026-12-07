import Link from "next/link";
import { SITE } from "@/lib/site";
import { navItems } from "@/lib/nav";

/*
 * 注意：本文件是 Server Component（在 layout.tsx 中被引入），
 * 因此不能使用 styled-jsx 的 <style jsx>，页脚样式统一写成内联样式。
 */

export default function SiteFooter() {
  const year = 2026;

  return (
    <footer
      style={{
        background: "var(--cream)",
        borderTop: "1px solid var(--line)",
        marginTop: "auto",
      }}
    >
      <div className="shell" style={{ paddingBlock: "3rem 2rem" }}>
        <div
          style={{
            display: "grid",
            gap: "2rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "1.375rem",
                fontWeight: 700,
                letterSpacing: "-0.04em",
                display: "flex",
                alignItems: "baseline",
              }}
            >
              {SITE.name}
              <span style={{ color: "var(--accent)" }}>.</span>
            </div>
            <p
              className="t-small"
              style={{ marginTop: "0.75rem", maxWidth: "30ch" }}
            >
              韩国旅行综合指南。首尔、釜山、济州岛三地的景点、美食、交通与追星信息都放在这里。
            </p>
            <p
              style={{
                marginTop: "1.25rem",
                fontSize: "0.6875rem",
                letterSpacing: "0.18em",
                color: "var(--ink-4)",
              }}
            >
              SEOUL · BUSAN · JEJU
            </p>
          </div>

          <div>
            <h2
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--ink-4)",
                fontWeight: 600,
                margin: "0 0 1rem",
              }}
            >
              全部栏目
            </h2>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "0.5rem 1.5rem",
              }}
            >
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    style={{
                      fontSize: "0.8125rem",
                      color: "var(--ink-3)",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="rule" style={{ marginBlock: "2.5rem 1.5rem" }} />

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem 1.5rem",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p style={{ margin: 0, fontSize: "0.75rem", color: "var(--ink-4)" }}>
            © {year} {SITE.name}. 旅行信息仅供参考，实际行程请以官方网站最新公告为准。
          </p>
          <p style={{ margin: 0, fontSize: "0.75rem", color: "var(--ink-4)" }}>
            图片来源：韩国旅游发展局 Visit Korea 等官方网站
          </p>
        </div>
      </div>
    </footer>
  );
}
