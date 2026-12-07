interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** 列表为空 / 无搜索结果 */
export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "3.5rem 1.5rem",
        border: "1px dashed var(--line-strong)",
        borderRadius: "var(--radius-lg)",
        background: "var(--cream)",
      }}
    >
      <p className="t-h3" style={{ margin: 0 }}>
        {title}
      </p>
      {description ? (
        <p className="t-small" style={{ margin: "0.5rem 0 0" }}>
          {description}
        </p>
      ) : null}
      {actionLabel && onAction ? (
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={onAction}
          style={{ marginTop: "1.25rem" }}
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
