import type { ReactNode } from "react";

interface PageHeaderProps {
  label?: string;
  title: string;
  description?: string;
  /** 右侧操作区，如筛选按钮 */
  actions?: ReactNode;
  /** 是否使用米白背景 */
  soft?: boolean;
}

/** 内页统一页头 */
export default function PageHeader({
  label,
  title,
  description,
  actions,
  soft = true,
}: PageHeaderProps) {
  return (
    <section
      style={{
        background: soft ? "var(--cream)" : "var(--paper)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div
        className="shell"
        style={{
          paddingBlock: "clamp(2.25rem, 5vw, 3.75rem)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "1.5rem",
        }}
      >
        <div style={{ maxWidth: "46rem" }}>
          {label ? (
            <p className="t-label" style={{ margin: "0 0 0.75rem" }}>
              {label}
            </p>
          ) : null}
          <h1 className="t-h1" style={{ margin: 0 }}>
            {title}
          </h1>
          {description ? (
            <p
              className="t-body"
              style={{ margin: "1rem 0 0", maxWidth: "40rem" }}
            >
              {description}
            </p>
          ) : null}
        </div>
        {actions ? <div>{actions}</div> : null}
      </div>
    </section>
  );
}
