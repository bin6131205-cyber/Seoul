# Seoul · 韩国旅行综合指南

面向中文旅行者的韩国自由行指南站点，覆盖**首尔、釜山、济州**三地，手机优先、公开免登录。
线上地址：<https://bin6131205-cyber.github.io/Seoul/>

---

## 内容范围

| 板块 | 内容 |
| --- | --- |
| 地区探索 | 首尔 18 个区、釜山 12 处、济州 14 处，共 52 个地点详情页 |
| 旅行分类 | 景点 / 美食 / 咖啡厅 / 购物 / 住宿 / 体验 六大分类 |
| 交通指南 | 仁川、金浦、金海、济州四大机场；**机场大巴独立分组**；AREX 机场铁路；首尔与釜山地铁公交；KTX / SRT / ITX；城际与高速巴士；T-money / WOWPASS；Naver Map / KakaoMap |
| 演唱会场馆 | 10 个主要 K-pop 演出场馆 |
| 娱乐公司 | 16 家经纪公司（仅作信息索引，**不提供总部参观指引**） |
| K-pop 追星 | 官方活动与粉丝自发活动分开标注，已过期的不标为「进行中」 |
| 实用工具 | 官方与常用网站索引，按用途分组 |
| 我的旅行计划 | 计划信息、日程、地点收藏、预算、机票住宿、行李清单，全部支持增删改 |

---

## 技术栈

- **Next.js 16**（App Router + Turbopack）+ **React 19** + **TypeScript**（strict）
- **Tailwind CSS v4**（经 `@tailwindcss/turbopack` 处理）
- 静态导出（`output: "export"`），无服务端运行时
- 计划器数据存 **localStorage**，不涉及任何账号或后端

---

## 本地开发

```bash
npm install
npm run dev          # http://localhost:3000
```

构建静态站点：

```bash
npm run build        # 产物输出到 out/
```

本地预览构建结果（需按子路径访问）：

```bash
NEXT_PUBLIC_BASE_PATH=/Seoul npx next build
npx serve out
# 打开 http://localhost:3000/Seoul/
```

---

## 部署到 GitHub Pages

已配置 `.github/workflows/deploy.yml`，推送到 `main` 分支即自动构建并发布。

**一次性设置**（只需做一次）：仓库 → Settings → Pages → Source 选择 **GitHub Actions**。

**关键配置说明**

`next.config.ts` 从环境变量读取子路径，因此本地开发用根路径、线上用 `/Seoul/`，互不影响：

```ts
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
// output: "export" / trailingSlash: true / images.unoptimized: true
// basePath、assetPrefix 均取该变量
```

工作流中对应设置 `NEXT_PUBLIC_BASE_PATH: /Seoul`，并在构建后写入 `out/.nojekyll`，防止 GitHub Pages 的 Jekyll 处理忽略 `_next` 目录。

> 若把仓库改名，需同步修改 `deploy.yml` 里的 `NEXT_PUBLIC_BASE_PATH`。

---

## 图片来源与许可

本站所有照片均来自 **韩国旅游发展局（Korea Tourism Organization）运营的 VisitKorea 官方图片库**，通过其公开的内容页面获取：

- 中文站：`https://chinese.visitkorea.or.kr/`
- 英文站：`https://english.visitkorea.or.kr/`
- 图片 CDN：`https://tong.visitkorea.or.kr/cms/resource/`

**版权归韩国旅游发展局所有**，本站仅作旅行信息展示用途。每张图片在页面右下角标注了来源署名。

### 处理方式

- 所有图片统一下载后裁切为 **1200×900（4:3）**，保证版面一致
- 部分图床文件实际为 BMP 格式，已转码为标准 JPEG
- 按语义重命名文件（如 `icn-terminal2.jpg`、`busan-gamcheon.jpg`），便于维护与核对

### 图片目录

| 目录 | 数量 | 用途 |
| --- | --- | --- |
| `public/images/home/` | 8 | 首页轮播与版块配图 |
| `public/images/cover/` | 3 | 三大地区封面 |
| `public/images/seoul/` | 26 | 首尔地点配图 |
| `public/images/busan/` | 12 | 釜山地点配图 |
| `public/images/jeju/` | 14 | 济州地点配图 |
| `public/images/transport/` | 21 | 交通指南各分组配图 |
| `public/images/venues/` | 10 | 演唱会场馆配图 |
| **合计** | **94** | |

### 关于图片题材的说明

VisitKorea 图片库中，部分交通主题（AREX 列车、地铁车厢、KTX 列车实物等）缺少可确证的官方实拍。对于这类情况，**没有使用 AI 生成图冒充官方照片，也没有虚构图片来源**，而是选用同一城市的真实官方实拍作为该条目的配图，并在署名中**如实描述画面内容**（例如标注为「首尔昌德宫实拍」而非「KTX 列车实拍」）。

---

## 数据准确性说明

交通类信息（线路、票价、运营时间、班次）**未做任何推测性填写**。页面中给出的均为方向性说明与官方查询入口，具体票价与时刻以运营方公布为准。各类信息页均附有免责提示。

场馆与公司信息仅用于行程规划参考。娱乐公司条目**不提供「总部可参观」这类指引**，因为绝大多数经纪公司办公场所不对外开放。

K-pop 活动条目区分**官方主办**与**粉丝自发**两类；已结束的活动不会标记为进行中。

---

## 目录结构

```
src/
├── app/                    # 路由（App Router）
│   ├── page.tsx            # 首页
│   ├── regions/            # 地区探索（含 [slug] 详情）
│   ├── categories/         # 旅行分类（含 [slug] 详情）
│   ├── place/[id]/         # 52 个地点详情页（静态生成）
│   ├── transport/          # 交通指南
│   ├── venues/             # 演唱会场馆
│   ├── entertainment/      # 娱乐公司
│   ├── kpop/               # K-pop 追星
│   ├── tools/              # 实用工具
│   └── planner/            # 我的旅行计划
├── components/             # 通用组件
├── data/                   # 结构化内容（地区、地点、交通、场馆等）
└── lib/                    # 工具函数、导航配置、计划器状态
```

地点详情页采用 `generateStaticParams` + `dynamicParams = false`，构建期生成全部静态页面，共 **73 个路由**。
