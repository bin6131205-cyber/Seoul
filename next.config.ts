import type { NextConfig } from "next";

/**
 * GitHub Pages 部署说明
 * ----------------------
 * 静态导出到 out/，由 GitHub Actions 发布到 Pages。
 *
 * 仓库名为 Seoul 时，站点地址为 https://<user>.github.io/Seoul/
 * 因此在 CI 中通过环境变量注入子路径：
 *   NEXT_PUBLIC_BASE_PATH=/Seoul
 *
 * 本地开发不设置该变量，路径为根路径，互不影响。
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // 静态导出（GitHub Pages 只提供静态文件）
  output: "export",

  // 使用 /path/ 形式输出，保证刷新子页面不会 404
  trailingSlash: true,

  // 静态导出不支持默认图片优化 loader
  images: {
    unoptimized: true,
  },

  // GitHub Pages 仓库子路径
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,

  // 注意：cacheComponents / partialPrefetching 与 output:"export" 不兼容，已关闭
  experimental: {
    agentFeedback: true,
  },

  // Tailwind v4 通过 turbopack 规则处理 CSS
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
