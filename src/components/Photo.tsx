"use client";

import { useState } from "react";
import { img as resolveImg } from "@/lib/site";

interface PhotoProps {
  /** public/images 下的路径，如 /images/seoul/cover.jpg */
  src: string;
  alt: string;
  /** 失败时显示的兜底文字 */
  fallback?: string;
  className?: string;
  /** 是否优先加载（首屏大图） */
  priority?: boolean;
  /** 图片说明（来源），显示在底部 */
  credit?: string;
  /** 覆盖外层容器类名 */
  frameClassName?: string;
}

/**
 * 带加载失败兜底的图片组件。
 * 静态导出下不使用 next/image，避免图片优化带来的部署问题。
 */
export default function Photo({
  src,
  alt,
  fallback,
  className = "",
  priority = false,
  credit,
  frameClassName = "",
}: PhotoProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`img-fallback ${frameClassName}`}
        role="img"
        aria-label={alt}
      >
        <span>{fallback ?? alt}</span>
      </div>
    );
  }

  return (
    <div className={`frame ${frameClassName}`}>
      {/* eslint-disable-next-line @next/next/no-img-element --
          静态导出（output:"export"）下 next/image 的优化服务不可用，
          且本项目所有图片已手工统一裁切为 1200×900，
          直接用原生 img 配合 loading/decoding 控制更可控。 */}
      <img
        src={resolveImg(src)}
        alt={alt}
        className={className}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFailed(true)}
        onLoad={() => setLoaded(true)}
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.4s ease",
        }}
      />
      {credit ? (
        <span
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            padding: "0.2rem 0.5rem",
            background: "rgba(255,255,255,0.86)",
            color: "var(--ink-3)",
            fontSize: "0.625rem",
            letterSpacing: "0.02em",
          }}
        >
          {credit}
        </span>
      ) : null}
    </div>
  );
}
