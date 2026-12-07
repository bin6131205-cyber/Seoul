import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import PlaceGrid from "@/components/PlaceGrid";
import { categories, getCategory } from "@/data/categories";
import { getPlacesByCategory } from "@/data/places";
import { regions } from "@/data/regions";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return { title: "分类未找到" };
  return { title: cat.name, description: cat.description };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();

  const places = getPlacesByCategory(cat.slug);

  return (
    <>
      <PageHeader
        label="Category"
        title={cat.name}
        description={cat.description}
        actions={
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {regions.map((r) => {
              const n = places.filter((p) => p.region === r.slug).length;
              return (
                <Link
                  key={r.slug}
                  href={`/regions/${r.slug}`}
                  className="chip"
                  style={{ opacity: n === 0 ? 0.5 : 1 }}
                >
                  {r.name} {n}
                </Link>
              );
            })}
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <PlaceGrid
            places={places}
            showCategoryFilter={false}
            showRegionFilter
            columns={3}
            placeholder={`在${cat.name}里搜索`}
          />
        </div>
      </section>

      <section className="section--soft" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="shell" style={{ paddingBlock: "2.5rem" }}>
          <p className="t-label" style={{ margin: 0 }}>
            其他分类
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.45rem",
              marginTop: "1rem",
            }}
          >
            {categories
              .filter((c) => c.slug !== cat.slug)
              .map((c) => (
                <Link key={c.slug} href={`/categories/${c.slug}`} className="chip">
                  {c.name}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
