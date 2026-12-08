import Link from "next/link";
import Photo from "@/components/Photo";
import SectionHeading from "@/components/SectionHeading";
import PlaceCard from "@/components/PlaceCard";
import { regions } from "@/data/regions";
import { categories } from "@/data/categories";
import { allPlaces } from "@/data/places";
import { transportGroups, transportItems } from "@/data/transport";
import { venues } from "@/data/venues";
import { kpopChannels, kpopGuides } from "@/data/kpop";
import { toolCategories, getToolsByCategory } from "@/data/tools";
import { SITE } from "@/lib/site";

const featuredIds = [
  "seoul-gyeongbokgung",
  "seoul-seongsu",
  "busan-gamcheon",
  "jeju-seongsan-ilchulbong",
];

export default function HomePage() {
  const featured = featuredIds
    .map((id) => allPlaces.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const popular = allPlaces.filter((p) => p.category === "attraction").slice(0, 6);

  return (
    <>
      {/* ===== 首屏 ===== */}
      <section style={{ background: "var(--paper)" }}>
        <div
          className="shell"
          style={{
            paddingBlock: "clamp(2.5rem, 6vw, 4.5rem)",
            display: "grid",
            gap: "clamp(2rem, 4vw, 3.5rem)",
            alignItems: "center",
          }}
        >
          <div style={{ maxWidth: "52rem" }}>
            <p className="t-label" style={{ margin: "0 0 1.1rem" }}>
              Korea Travel Guide · 简体中文
            </p>
            <h1 className="t-display" style={{ margin: 0 }}>
              用一份指南，
              <br />
              走完首尔、釜山与济州。
            </h1>
            <p
              className="t-body"
              style={{
                margin: "1.5rem 0 0",
                fontSize: "1rem",
                maxWidth: "38rem",
              }}
            >
              景点、美食、咖啡厅、购物、住宿与体验活动，加上机场交通、演唱会场馆和
              K-pop 追星信息。所有地点都能一键跳到地图，所有行程都能保存到你的旅行计划里。
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.7rem",
                marginTop: "2rem",
              }}
            >
              <Link href="/regions" className="btn btn--primary">
                开始探索地区
              </Link>
              <Link href="/planner" className="btn btn--ghost">
                建立我的行程
              </Link>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "0.75rem" }}>
            <div className="card" style={{ overflow: "hidden" }}>
              <div style={{ aspectRatio: "16 / 10" }}>
                <Photo
                  src="/images/home/hero.jpg"
                  alt="首尔南山首尔塔夜景与南山城墙"
                  fallback="首尔 · 南山"
                  priority
                  credit="韩国旅游发展局 Visit Korea（南山首尔塔实拍）"
                />
              </div>
            </div>
            <div className="card" style={{ overflow: "hidden" }}>
              <div style={{ aspectRatio: "16 / 10", height: "100%" }}>
                <Photo
                  src="/images/home/hero-2.jpg"
                  alt="釜山海云台海岸与海边公寓楼"
                  fallback="釜山 · 海云台"
                  priority
                  credit="韩国旅游发展局 Visit Korea（海云台海水浴场实拍）"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 三个地区 ===== */}
      <section className="section section--soft">
        <div className="shell">
          <SectionHeading
            label="Regions"
            title="三个地区，三种节奏"
            description="首尔是城市漫游与潮流的中心，釜山是海岸与夜市的慢节奏，济州岛是火山与海的自然线路。"
            moreHref="/regions"
          />
          <div className="grid grid--3">
            {regions.map((region) => (
              <Link
                key={region.slug}
                href={`/regions/${region.slug}`}
                className="card card--hover"
              >
                <div className="card__media" style={{ aspectRatio: "3 / 4" }}>
                  <Photo
                    src={region.image}
                    alt={`${region.name}风景`}
                    fallback={region.name}
                    credit={region.imageCredit}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: "0.9rem",
                      left: "0.9rem",
                      background: "rgba(255,255,255,0.92)",
                      color: "var(--ink)",
                      padding: "0.28rem 0.7rem",
                      borderRadius: "999px",
                      fontSize: "0.6875rem",
                      letterSpacing: "0.12em",
                      fontWeight: 600,
                    }}
                  >
                    {region.nameEn}
                  </span>
                </div>
                <div className="card__body">
                  <h3 className="card__title" style={{ marginTop: 0 }}>
                    {region.name}
                  </h3>
                  <p className="card__desc">{region.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 六大分类 ===== */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            label="Categories"
            title="从六个分类开始找"
            description="每个分类都能按地区与关键词筛选，直接找到你要去的地方。"
            moreHref="/categories"
          />
          <div className="grid grid--3">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="card card--hover"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "1rem 1.15rem",
                }}
              >
                <div
                  style={{
                    width: "3.25rem",
                    height: "3.25rem",
                    flex: "0 0 3.25rem",
                    borderRadius: "999px",
                    background: "var(--accent-soft)",
                    display: "grid",
                    placeItems: "center",
                    color: "var(--accent-dark)",
                    fontSize: "1rem",
                    fontWeight: 600,
                  }}
                >
                  {cat.name.slice(0, 1)}
                </div>
                <div style={{ minWidth: 0 }}>
                  <p className="t-h3" style={{ margin: 0 }}>
                    {cat.name}
                  </p>
                  <p
                    className="t-small"
                    style={{
                      margin: "0.15rem 0 0",
                      display: "-webkit-box",
                      WebkitLineClamp: 1,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 精选推荐 ===== */}
      {featured.length > 0 ? (
        <section className="section section--soft">
          <div className="shell">
            <SectionHeading
              label="Highlights"
              title="这一季值得去的地方"
              description="从传统宫殿到海边的火山口，四个不同气质的去处。"
              moreHref="/categories/attraction"
            />
            <div className="grid grid--2">
              {featured.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ===== 人气景点 ===== */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            label="Attractions"
            title="人气景点"
            description="第一次去韩国最常被列入行程的地点。"
            moreHref="/categories/attraction"
          />
          <div className="grid grid--3">
            {popular.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== 交通 ===== */}
      <section className="section section--sand">
        <div className="shell">
          <SectionHeading
            label="Transport"
            title="从落地到进城，先把交通搞明白"
            description="四大机场、机场大巴、AREX、地铁与 KTX / SRT，一条条讲清楚，票价与班次一律以官方为准。"
            moreHref="/transport"
          />
          <div className="grid grid--2">
            <div className="panel" style={{ background: "var(--paper)" }}>
              <p className="t-label" style={{ margin: 0 }}>
                交通栏目
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0 0" }}>
                {transportGroups.map((g) => {
                  const count = transportItems.filter((t) => t.group === g.key).length;
                  return (
                    <li
                      key={g.key}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0.6rem 0",
                        borderBottom: "1px solid var(--line)",
                        fontSize: "0.875rem",
                      }}
                    >
                      <span>{g.title}</span>
                      <span className="t-small" style={{ fontSize: "0.75rem" }}>
                        {count} 条
                      </span>
                    </li>
                  );
                })}
              </ul>
              <Link
                href="/transport"
                className="btn btn--ghost btn--sm"
                style={{ marginTop: "1.25rem" }}
              >
                打开交通指南
              </Link>
            </div>
            <div className="panel" style={{ background: "var(--paper)" }}>
              <p className="t-label" style={{ margin: 0 }}>
                必读提示
              </p>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "1rem 0 0",
                  display: "grid",
                  gap: "0.9rem",
                }}
              >
                <li className="t-small">
                  T-money / WOWPASS 可在机场与便利店购买与充值，地铁与公交都能刷。
                </li>
                <li className="t-small">
                  Naver 地图与 Kakao 地图在韩国比 Google 地图准确，建议两个都装。
                </li>
                <li className="t-small">
                  机场大巴线路与班次会调整，出发前请在机场官网确认当日的时刻表。
                </li>
                <li className="t-small">
                  KTX 与 SRT 是两套系统，车票不通用，购票时注意区分。
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 场馆 + 公司 ===== */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            label="Concert & Labels"
            title="演唱会场馆与娱乐公司"
            description="十个主要演出场馆的交通方式与注意事项，十六家娱乐公司的官方信息入口。"
          />
          <div className="grid grid--2">
            <div>
              <h3 className="t-h3" style={{ marginTop: 0 }}>
                演唱会场馆
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0 0" }}>
                {venues.slice(0, 6).map((v) => (
                  <li
                    key={v.id}
                    style={{
                      padding: "0.7rem 0",
                      borderBottom: "1px solid var(--line)",
                    }}
                  >
                    <p style={{ margin: 0, fontSize: "0.875rem", fontWeight: 550 }}>
                      {v.name}
                    </p>
                    <p className="t-small" style={{ margin: "0.1rem 0 0", fontSize: "0.75rem" }}>
                      {v.city} · {v.nearestStation}
                    </p>
                  </li>
                ))}
              </ul>
              <Link
                href="/venues"
                className="btn btn--ghost btn--sm"
                style={{ marginTop: "1.25rem" }}
              >
                查看全部场馆
              </Link>
            </div>
            <div className="panel">
              <p className="t-label" style={{ margin: 0 }}>
                重要说明
              </p>
              <p className="t-body" style={{ margin: "0.8rem 0 0" }}>
                娱乐公司的办公地点是办公场所，不是旅游景点，不对外开放参观。想看艺人请通过官方演唱会、签售会与公开活动渠道。
              </p>
              <Link
                href="/entertainment"
                className="btn btn--ghost btn--sm"
                style={{ marginTop: "1.25rem" }}
              >
                查看公司信息
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== K-pop ===== */}
      <section className="section section--soft">
        <div className="shell">
          <SectionHeading
            label="K-pop"
            title="K-pop 追星实践指南"
            description="专辑店、官方周边、快闪店、签售、音乐节目与演唱会，如何区分官方活动与粉丝自发活动。"
            moreHref="/kpop"
          />
          <div className="grid grid--3">
            {kpopGuides.slice(0, 3).map((g) => (
              <div key={g.title} className="card" style={{ padding: "1.35rem" }}>
                <p className="tag">指南</p>
                <h3 className="t-h3" style={{ margin: "0.65rem 0 0.5rem" }}>
                  {g.title}
                </h3>
                <p className="card__desc">{g.text}</p>
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              marginTop: "1.5rem",
            }}
          >
            {kpopChannels.slice(0, 8).map((c) => (
              <a
                key={c.id}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="chip"
              >
                {c.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 工具 ===== */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            label="Tools"
            title="出行必备网站"
            description="翻译、地图、官方旅游网站、交通卡、票务与购物，都是官方网站。"
            moreHref="/tools"
          />
          <div className="grid grid--4">
            {toolCategories.map((cat) => (
              <div key={cat} className="panel" style={{ padding: "1.25rem" }}>
                <p className="t-h3" style={{ margin: 0, fontSize: "0.9375rem" }}>
                  {cat}
                </p>
                <p className="t-small" style={{ margin: "0.35rem 0 0" }}>
                  {getToolsByCategory(cat).length} 个网站
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section style={{ background: "var(--ink)", color: "#fff" }}>
        <div
          className="shell"
          style={{
            paddingBlock: "clamp(3rem, 6vw, 4.5rem)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1.5rem",
          }}
        >
          <div style={{ maxWidth: "34rem" }}>
            <p className="t-label" style={{ margin: 0, color: "var(--accent-soft)" }}>
              My Trip Planner
            </p>
            <h2 className="t-h2" style={{ margin: "0.7rem 0 0", color: "#fff" }}>
              把收藏、行程和预算放在一起
            </h2>
            <p
              style={{
                margin: "0.9rem 0 0",
                fontSize: "0.9375rem",
                lineHeight: 1.8,
                color: "rgba(255,255,255,0.72)",
              }}
            >
              建立旅行计划，按天安排行程，记录机票与住宿，管理预算与清单。数据保存在你自己的浏览器里，刷新不会丢失。
            </p>
          </div>
          <Link
            href="/planner"
            className="btn"
            style={{ background: "#fff", color: "var(--ink)" }}
          >
            打开我的旅行计划
          </Link>
        </div>
      </section>

      <div className="shell" style={{ paddingBlock: "2rem" }}>
        <p className="t-small" style={{ margin: 0, color: "var(--ink-4)" }}>
          {SITE.name} · 图片来源以韩国旅游发展局等官方网站为主，详见页面图片署名与页脚说明。
        </p>
      </div>
    </>
  );
}
