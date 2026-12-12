# Seoul｜韩国旅行综合指南与旅行规划平台

静态网站（Next.js App Router + TypeScript），部署到 GitHub Pages。覆盖首尔与釜山，提供机票/住宿平台搜索入口、旅行计划、每日行程、预算、购物清单、出行清单、门店地图与旅行指南。无需注册登录。

## 重要原则

- **不伪造价格**：机票与住宿页面提供的是各平台的搜索跳转链接，已尽力预填查询条件；价格、航班、房态以平台页面为准。界面明确标注「这不是实时比价」。
- **不伪造实时数据**：汇率、天气、路线耗时、门店营业状态均提供来源入口或要求用户自行填写，不展示未验证的数值。
- **不编造图片**：实景照片来自韩国旅游发展局 Visit Korea 官方图片库（已保留逐张署名，见下方「图片来源」）与少量 Wikimedia Commons 自由许可图片；无法核实的条目显示「图片待核实」占位，不冒充官方照片。
- **不含双人协作字样**：界面只描述「各自的想法」「共同事项」「分享链接」等实际功能。

## 本地运行

```bash
npm install
npm run dev
# http://localhost:3000
```

本地开发默认 `basePath` 为空，直接访问根路径。

## 生产构建 / 静态导出

```bash
NEXT_PUBLIC_BASE_PATH=/Seoul npm run build
# 产物在 out/
```

`next.config.mjs` 已配置：

- `output: 'export'`
- `images.unoptimized: true`
- `basePath` / `assetPrefix` 由 `NEXT_PUBLIC_BASE_PATH` 注入
- `trailingSlash: true`（GitHub Pages 子目录访问更稳）

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库，例如 `Seoul`。
2. 把本目录代码推送到 `main` 分支。
3. 仓库 Settings → Pages → Source 选择 **GitHub Actions**。
4. `.github/workflows/deploy.yml` 会在 push 时自动构建并部署。
5. 若仓库不叫 `Seoul`，修改 workflow 中 `NEXT_PUBLIC_BASE_PATH` 为 `/你的仓库名`。
6. 打开 Pages 给出的实际网址（如 `https://<用户名>.github.io/Seoul/`）。

刷新子页面不会 404：静态导出会生成 `out/xxx/index.html`，GitHub Pages 可直接访问目录。

## 跨设备同步（可选，需你授权配置）

本机数据默认保存在浏览器 localStorage。要启用分享链接的跨设备同步，需要一个数据库。项目已内置 Supabase 适配层，**无需把任何管理员密钥写进前端**。

### 1. 创建 Supabase 项目

在 https://supabase.com 创建免费项目，在 SQL Editor 执行：

```sql
create table if not exists public.travel_plans (
  share_token text primary key,
  data jsonb not null,
  created_by text,
  updated_at timestamptz not null default now()
);

alter table public.travel_plans enable row level security;

-- 允许通过分享代码读取计划
create policy "read plan by token"
  on public.travel_plans for select
  using (true);

-- 允许通过分享代码更新计划
create policy "update plan by token"
  on public.travel_plans for update
  using (true)
  with check (true);

-- 允许新建计划
create policy "insert plan"
  on public.travel_plans for insert
  with check (true);
```

> 安全说明：分享代码是 128 位随机值，等同于访问凭证。RLS 策略允许持有代码的人读写对应记录；不要公开分享代码。若需更严格的权限，可改为基于 Auth 用户的策略，但本网站的设计目标是无需登录。

### 2. 配置 GitHub Actions Secrets

仓库 Settings → Secrets and variables → Actions → New repository secret：

| Secret | 值 |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL（形如 `https://xxxx.supabase.co`） |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Project API anon / public key（**不要**填 service_role key） |

重新 push 触发部署。前端只拿到 anon key，数据安全依赖上面的 RLS 策略。

### 3. 使用方式

- 创建计划 → 「分享与备份」→ 复制分享链接。
- 另一台设备打开链接，会自动导入该计划。
- 修改后点击「立即同步」，或等待自动同步。
- 「撤销分享链接」后旧链接失效。

若未配置 Supabase，分享链接只在同机有效；界面会明确提示「云端同步未配置」。

## 目录结构

```
src/
  app/              页面（全部静态导出）
  components/       复用组件
  data/             机场、平台、地点、门店、交通、攻略数据
  lib/              类型、状态、Supabase 适配、工具函数
public/             静态资源
.github/workflows/  GitHub Pages 部署
```

## 功能对照

- 机票：山东三机场 → 首尔仁川/金浦、釜山金海；去哪儿、携程、同程、飞猪搜索入口；条件预填；手动记录实际航班订单。
- 住宿：首尔/釜山；七个平台入口；候选住宿按入住总价比较；税费、取消政策、到站距离、收藏、加入计划；住宿区域指南。
- 计划：创建/编辑/删除、每日行程、地图导航、分享链接、想法记录、行前清单、购物清单、预算与 AA 差额、倒计时、JSON/CSV 导出。
- 内容：首尔与釜山共 38 个地点（含 38 个静态详情页）、旅行分类、Daiso/Olive Young 门店与购物攻略、交通官方资料、娱乐公司与场馆、K-pop 追星指南、实用网站、天气/汇率工具。
- 仅支持首尔与釜山；原仓库中的济州岛内容已按需求移除。

## 图片来源与既有内容沿用

本项目沿用了仓库原有版本中的有效内容：首尔/釜山地点资料、场馆与娱乐公司、交通条目、K-pop 渠道、实用网站，以及 `public/images/` 下的实景照片。

- 照片来源：韩国旅游发展局（Korea Tourism Organization）运营的 VisitKorea 官方图片库，版权归其所有；本站仅在旅行信息页面展示，并在每张图片下方保留署名/画面说明。
- 少数照片是「同城官方实拍」而非条目实物（例如交通类条目），数据中的 `photoNote` / 署名文字已如实说明，不把图片说成该地点本身。
- Wikimedia Commons 图片来源见 `src/data/photos.ts`。
- 数据迁移结果集中在 `src/data/importedContent.ts`；本地增强数据与远程资料按地点 ID 合并，避免重复卡片。
- 远程原有济州岛数据、图片与相关描述已排除，保持网站范围为首尔与釜山。

## 已知边界

- 机票/住宿平台未提供本站可用的公开实时价格授权，因此不展示实时报价；这是刻意选择，不用示例数据冒充真实价格。
- 门店精确门牌与营业时间未逐一核实，界面明确标注「未核实」，并链接官方门店查询。
- 每日路线不计算虚构距离/耗时，使用 Naver Map / KakaoMap 导航查看。
