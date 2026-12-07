import Link from "next/link";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  /** 右侧“查看全部”链接 */
  moreHref?: string;
  moreLabel?: string;
  children?: ReactNode;
}

/** 首页与内页的区块标题 */
export default function SectionHeading({
  label,
  title,
  description,
  moreHref,
  moreLabel = "查看全部",
  children,
}: SectionHeadingProps) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: "1rem 2rem",
        marginBottom: "2rem",
      }}
    >
      <div style={{ maxWidth: "42rem" }}>
        {label ? (
          <p className="t-label" style={{ margin: "0 0 0.65rem" }}>
            {label}
          </p>
        ) : null}
        <h2 className="t-h2" style={{ margin: 0 }}>
          {title}
        </h2>
        {description ? (
          <p className="t-body" style={{ margin: "0.7rem 0 0" }}>
            {description}
          </p>
        ) : null}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        {children}
        {moreHref ? (
          <Link href={moreHref} className="link">
            {moreLabel} <span aria-hidden="true">→</span>
          </Link>
        ) : null}
      </div>
    </div>
  );
}
