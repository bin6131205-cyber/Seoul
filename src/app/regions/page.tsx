import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Photo from "@/components/Photo";
import { regions } from "@/data/regions";
import { allPlaces } from "@/data/places";

export const metadata: Metadata = {
  title: "地区探索",
  description:
    "首尔、釜山、济州岛三个地区的旅行指南，包含必去地点、交通方式与行程建议。",
};

export default function RegionsPage() {
  return (
    <>
      <PageHeader
        label="Regions"
        title="地区探索"
        description="选一个地区，再按分类找地点。三个地区都有独立的地点列表、交通说明与行程建议。"
      />

      <section className="section">
        <div className="shell" style={{ display: "grid", gap: "2.5rem" }}>
          {regions.map((region, index) => {
            const places = allPlaces.filter((p) => p.region === region.slug);
            const isEven = index % 2 === 0;
            return (
              <article
                key={region.slug}
                className="card"
                style={{ padding: 0, overflow: "hidden" }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr",
                    gap: 0,
                  }}
                  className="region-row"
                >
                  <div
                    style={{
                      order: isEven ? 0 : 1,
                      aspectRatio: "4 / 3",
                      minHeight: "240px",
                    }}
                  >
                    <Photo
                      src={region.image}
                      alt={`${region.name}风景`}
                      fallback={region.name}
                      credit={region.imageCredit}
                    />
                  </div>
                  <div
                    style={{
                      padding: "clamp(1.5rem, 3vw, 2.5rem)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                    }}
                  >
                    <p className="t-label" style={{ margin: 0 }}>
                      {region.nameEn}
                    </p>
                    <h2 className="t-h2" style={{ margin: "0.6rem 0 0" }}>
                      {region.name}
                    </h2>
                    <p className="t-small" style={{ margin: "0.35rem 0 0" }}>
                      {region.tagline}
                    </p>
                    <p className="t-body" style={{ margin: "1rem 0 0" }}>
                      {region.description}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.4rem",
                        marginTop: "1.25rem",
                      }}
                    >
                      {region.highlights.map((h) => (
                        <span key={h} className="tag">
                          {h}
                        </span>
                      ))}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: "1rem",
                        marginTop: "1.75rem",
                      }}
                    >
                      <Link
                        href={`/regions/${region.slug}`}
                        className="btn btn--primary btn--sm"
                      >
                        查看 {region.name} 全部地点（{places.length}）
                      </Link>
                      <span className="t-small" style={{ fontSize: "0.75rem" }}>
                        含交通、住宿与体验建议
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <style>{`
        @media (min-width: 900px) {
          .region-row {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
