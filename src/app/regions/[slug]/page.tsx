import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Photo from "@/components/Photo";
import PlaceGrid from "@/components/PlaceGrid";
import { regions, getRegion } from "@/data/regions";
import { getPlacesByRegion } from "@/data/places";
import { categories } from "@/data/categories";

export function generateStaticParams() {
  return regions.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) return { title: "地区未找到" };
  return {
    title: region.name,
    description: region.description.slice(0, 120),
  };
}

export default async function RegionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) notFound();

  const places = getPlacesByRegion(region.slug);
  const countByCategory = categories.map((c) => ({
    ...c,
    count: places.filter((p) => p.category === c.slug).length,
  }));

  return (
    <>
      {/* 头图 */}
      <section style={{ position: "relative", background: "var(--sand)" }}>
        <div style={{ height: "clamp(260px, 42vw, 460px)", overflow: "hidden" }}>
          <Photo
            src={region.image}
            alt={`${region.name}风景`}
            fallback={region.name}
            priority
            credit={region.imageCredit}
          />
        </div>
        <div className="shell" style={{ paddingBlock: "2rem" }}>
          <nav className="t-small" style={{ marginBottom: "1rem", fontSize: "0.75rem" }}>
            <Link href="/regions" className="link">
              地区探索
            </Link>
            <span style={{ margin: "0 0.4rem", color: "var(--ink-4)" }}>/</span>
            <span style={{ color: "var(--ink-2)" }}>{region.name}</span>
          </nav>
          <p className="t-label" style={{ margin: 0 }}>
            {region.nameEn}
          </p>
          <h1 className="t-h1" style={{ margin: "0.6rem 0 0" }}>
            {region.name}
          </h1>
          <p className="t-body" style={{ margin: "1rem 0 0", maxWidth: "44rem" }}>
            {region.description}
          </p>
        </div>
      </section>

      {/* 分类速览 */}
      <section className="section--soft" style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="shell" style={{ paddingBlock: "1.5rem" }}>
          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              overflowX: "auto",
              paddingBottom: "0.25rem",
            }}
          >
            {countByCategory
              .filter((c) => c.count > 0)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/categories/${c.slug}`}
                  className="chip"
                  style={{ whiteSpace: "nowrap" }}
                >
                  {c.name}
                  <span style={{ color: "var(--ink-4)" }}>{c.count}</span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* 地点列表 */}
      <section className="section">
        <div className="shell">
          <h2 className="t-h2" style={{ margin: "0 0 1.75rem" }}>
            {region.name}的地点
          </h2>
          <PlaceGrid places={places} showCategoryFilter showRegionFilter={false} />
        </div>
      </section>

      {/* 交通与提示 */}
      <section className="section section--cream" style={{ background: "var(--cream)" }}>
        <div className="shell grid grid--2">
          <div className="panel" style={{ background: "var(--paper)" }}>
            <p className="t-label" style={{ margin: 0 }}>
              如何抵达
            </p>
            <p className="t-body" style={{ margin: "0.8rem 0 0" }}>
              {region.gettingThere}
            </p>
            <Link href="/transport" className="link" style={{ marginTop: "1rem" }}>
              查看完整交通指南 →
            </Link>
          </div>
          <div className="panel" style={{ background: "var(--paper)" }}>
            <p className="t-label" style={{ margin: 0 }}>
              重点提示
            </p>
            <ul style={{ margin: "0.8rem 0 0", paddingLeft: "1.1rem" }}>
              <li className="t-small">
                地点详情页提供 Naver / Kakao 地图检索链接，地址以韩国本地地图为准。
              </li>
              <li className="t-small">
                营业时间、门票与预约方式会变动，出发前请查看官方渠道。
              </li>
              <li className="t-small">
                把想去的地方加入旅行计划后，可以按天安排顺序并估算预算。
              </li>
            </ul>
            <Link href="/planner" className="link" style={{ marginTop: "1rem" }}>
              打开我的旅行计划 →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
