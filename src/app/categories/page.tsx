import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Photo from "@/components/Photo";
import { categories } from "@/data/categories";
import { allPlaces } from "@/data/places";
import { regions } from "@/data/regions";

export const metadata: Metadata = {
  title: "旅行分类",
  description:
    "景点、美食、咖啡厅、购物、住宿、体验活动六个分类，按地区筛选浏览。",
};

export default function CategoriesPage() {
  return (
    <>
      <PageHeader
        label="Categories"
        title="旅行分类"
        description="六个分类覆盖一趟旅程里的全部内容。每个分类都支持按地区与关键词筛选。"
      />

      <section className="section">
        <div className="shell">
          <div className="grid grid--2">
            {categories.map((cat) => {
              const places = allPlaces.filter((p) => p.category === cat.slug);
              return (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="card card--hover"
                  style={{ display: "flex", flexDirection: "column" }}
                >
                  <div className="card__media" style={{ aspectRatio: "16 / 9" }}>
                    <Photo
                      src={cat.image}
                      alt={cat.name}
                      fallback={cat.name}
                      credit={cat.imageCredit}
                    />
                  </div>
                  <div className="card__body">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        justifyContent: "space-between",
                        gap: "1rem",
                      }}
                    >
                      <h2 className="card__title" style={{ margin: 0 }}>
                        {cat.name}
                      </h2>
                      <span className="t-small" style={{ fontSize: "0.75rem" }}>
                        {places.length} 个地点
                      </span>
                    </div>
                    <p className="card__desc" style={{ marginTop: "0.5rem" }}>
                      {cat.description}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.35rem",
                        marginTop: "0.9rem",
                      }}
                    >
                      {regions.map((r) => {
                        const n = places.filter((p) => p.region === r.slug).length;
                        if (n === 0) return null;
                        return (
                          <span key={r.slug} className="tag">
                            {r.name} {n}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
