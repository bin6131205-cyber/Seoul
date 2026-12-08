import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Photo from "@/components/Photo";
import { allPlaces, getPlace, getPlacesByRegion } from "@/data/places";
import { categories, getCategory } from "@/data/categories";
import { getRegion } from "@/data/regions";
import { placeHref, naverMapUrl, kakaoMapUrl, googleMapUrl } from "@/lib/site";

export function generateStaticParams() {
  return allPlaces.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const place = getPlace(id);
  if (!place) return { title: "地点未找到" };
  return {
    title: place.name,
    description: place.summary,
  };
}

export default async function PlaceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const place = getPlace(id);
  if (!place) notFound();

  const region = getRegion(place.region);
  const category = getCategory(place.category);
  const siblings = getPlacesByRegion(place.region)
    .filter((p) => p.id !== place.id)
    .slice(0, 3);

  const mapLinks = [
    { label: "Naver Map", url: naverMapUrl(place.mapQuery) },
    { label: "KakaoMap", url: kakaoMapUrl(place.mapQuery) },
    { label: "Google Maps", url: googleMapUrl(place.mapQuery) },
  ];

  return (
    <>
      {/* ===== 头部大图 ===== */}
      <section style={{ background: "var(--paper)", borderBottom: "1px solid var(--line)" }}>
        <div className="shell" style={{ paddingBlock: "2.5rem 2rem" }}>
          <nav
            aria-label="面包屑"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.4rem",
              alignItems: "center",
              fontSize: "0.75rem",
              color: "var(--ink-4)",
              marginBottom: "1.25rem",
            }}
          >
            <Link href="/" style={{ color: "var(--ink-4)" }}>
              首页
            </Link>
            <span>/</span>
            <Link href="/regions" style={{ color: "var(--ink-4)" }}>
              地区探索
            </Link>
            {region ? (
              <>
                <span>/</span>
                <Link href={`/regions/${region.slug}`} style={{ color: "var(--ink-4)" }}>
                  {region.name}
                </Link>
              </>
            ) : null}
            {category ? (
              <>
                <span>/</span>
                <Link href={`/categories/${category.slug}`} style={{ color: "var(--ink-4)" }}>
                  {category.name}
                </Link>
              </>
            ) : null}
          </nav>

          <div
            style={{
              display: "grid",
              gap: "2rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              alignItems: "center",
            }}
          >
            <div>
              <p className="t-label" style={{ margin: 0 }}>
                {region ? region.name : ""} · {category ? category.name : ""}
              </p>
              <h1
                className="t-h1"
                style={{ margin: "0.75rem 0 0", letterSpacing: "-0.035em" }}
              >
                {place.name}
              </h1>
              {place.nameEn ? (
                <p
                  style={{
                    margin: "0.4rem 0 0",
                    fontSize: "0.8125rem",
                    letterSpacing: "0.14em",
                    color: "var(--ink-4)",
                    textTransform: "uppercase",
                  }}
                >
                  {place.nameEn}
                </p>
              ) : null}
              <p className="t-body" style={{ marginTop: "1rem", maxWidth: "46ch" }}>
                {place.summary}
              </p>
              {place.tags && place.tags.length > 0 ? (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "1rem" }}>
                  {place.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            <Photo
              src={place.image}
              alt={place.name}
              fallback={place.name}
              priority
              credit={place.imageCredit}
              frameClassName="frame--hero"
            />
            {/* 配图与主题不完全对应时，如实说明图片实际内容 */}
            {place.imageNote ? (
              <p
                className="t-small"
                style={{
                  marginTop: "0.5rem",
                  color: "var(--ink-3)",
                  lineHeight: 1.6,
                }}
              >
                {place.imageNote}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {/* ===== 正文 + 侧栏 ===== */}
      <section className="section">
        <div className="shell">
          <div
            style={{
              display: "grid",
              gap: "2.5rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              alignItems: "start",
            }}
          >
            <article style={{ maxWidth: "62ch" }}>
              <h2 className="t-h3" style={{ marginTop: 0 }}>
                关于这里
              </h2>
              {place.description.map((para, i) => (
                <p key={i} className="t-body" style={{ marginTop: i === 0 ? "0.75rem" : "0.9rem" }}>
                  {para}
                </p>
              ))}

              {place.transport ? (
                <>
                  <h2 className="t-h3" style={{ marginTop: "2rem" }}>
                    怎么去
                  </h2>
                  <p className="t-body" style={{ marginTop: "0.75rem" }}>
                    {place.transport}
                  </p>
                </>
              ) : null}
            </article>

            <aside
              className="panel"
              style={{ background: "var(--cream)", padding: "1.5rem" }}
            >
              <h2
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--ink-4)",
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                实用信息
              </h2>

              <dl style={{ margin: "1rem 0 0", display: "grid", gap: "0.85rem" }}>
                <div>
                  <dt className="t-label" style={{ margin: 0 }}>
                    地址
                  </dt>
                  <dd className="t-body" style={{ margin: "0.2rem 0 0", fontSize: "0.875rem" }}>
                    {place.address}
                  </dd>
                </div>
                <div>
                  <dt className="t-label" style={{ margin: 0 }}>
                    地图检索词
                  </dt>
                  <dd className="t-body" style={{ margin: "0.2rem 0 0", fontSize: "0.875rem" }}>
                    {place.mapQuery}
                  </dd>
                </div>
                {region ? (
                  <div>
                    <dt className="t-label" style={{ margin: 0 }}>
                      所属地区
                    </dt>
                    <dd style={{ margin: "0.2rem 0 0" }}>
                      <Link
                        href={`/regions/${region.slug}`}
                        className="t-body"
                        style={{ fontSize: "0.875rem", color: "var(--accent)" }}
                      >
                        {region.name} 全部地点 →
                      </Link>
                    </dd>
                  </div>
                ) : null}
              </dl>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.4rem",
                  marginTop: "1.25rem",
                }}
              >
                {mapLinks.map((m) => (
                  <a
                    key={m.label}
                    href={m.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chip"
                  >
                    {m.label}
                  </a>
                ))}
              </div>

              {place.officialUrl ? (
                <a
                  href={place.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost btn--sm"
                  style={{ marginTop: "1.25rem", width: "100%", justifyContent: "center" }}
                >
                  {place.officialLabel ?? "官方网站"}
                </a>
              ) : null}

              <p
                style={{
                  margin: "1.25rem 0 0",
                  fontSize: "0.6875rem",
                  lineHeight: 1.6,
                  color: "var(--ink-4)",
                }}
              >
                营业时间、门票价格与休馆日可能调整，出行前请以官方页面或现场公告为准。
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* ===== 同地区推荐 ===== */}
      {siblings.length > 0 ? (
        <section className="section section--sand">
          <div className="shell">
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1rem",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: "1.5rem",
              }}
            >
              <h2 className="t-h2" style={{ margin: 0 }}>
                {region ? `同在${region.name}` : "附近看看"}
              </h2>
              {region ? (
                <Link
                  href={`/regions/${region.slug}`}
                  className="btn btn--ghost btn--sm"
                >
                  查看全部
                </Link>
              ) : null}
            </div>

            <div className="grid grid--3">
              {siblings.map((p) => (
                <Link
                  key={p.id}
                  href={placeHref(p.id)}
                  className="card"
                  style={{ display: "block" }}
                >
                  <Photo
                    src={p.image}
                    alt={p.name}
                    fallback={p.name}
                    frameClassName="frame--card"
                  />
                  <div style={{ padding: "1rem 1.1rem 1.2rem" }}>
                    <p className="tag" style={{ margin: 0 }}>
                      {categories.find((c) => c.slug === p.category)?.name ?? ""}
                    </p>
                    <h3 className="t-h3" style={{ margin: "0.5rem 0 0.35rem", fontSize: "1rem" }}>
                      {p.name}
                    </h3>
                    <p className="card__desc" style={{ margin: 0 }}>
                      {p.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

/** 静态导出：只为已知 id 生成页面 */
export const dynamicParams = false;
