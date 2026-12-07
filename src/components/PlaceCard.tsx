import Link from "next/link";
import Photo from "./Photo";
import type { Place } from "@/data/types";
import { getRegion } from "@/data/regions";
import { getCategory } from "@/data/categories";
import { placeHref } from "@/lib/site";

interface PlaceCardProps {
  place: Place;
  /** 是否显示地区标签（跨地区列表时有用） */
  showRegion?: boolean;
  /** 紧凑模式：横向小卡 */
  compact?: boolean;
}

/** 通用地点卡片 */
export default function PlaceCard({
  place,
  showRegion = true,
  compact = false,
}: PlaceCardProps) {
  const region = getRegion(place.region);
  const category = getCategory(place.category);

  if (compact) {
    return (
      <Link
        href={placeHref(place.id)}
        className="card card--hover"
        style={{
          display: "flex",
          alignItems: "stretch",
          gap: 0,
        }}
      >
        <div style={{ width: "7.5rem", flex: "0 0 7.5rem" }}>
          <Photo
            src={place.image}
            alt={place.name}
            fallback={place.name}
            frameClassName=""
            className=""
          />
        </div>
        <div
          style={{
            padding: "0.85rem 1rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            minWidth: 0,
          }}
        >
          <p
            className="t-small"
            style={{ margin: 0, fontSize: "0.6875rem", color: "var(--accent)" }}
          >
            {category?.name}
            {showRegion && region ? ` · ${region.name}` : ""}
          </p>
          <p
            className="card__title"
            style={{ margin: "0.3rem 0 0", fontSize: "0.9375rem" }}
          >
            {place.name}
          </p>
          <p
            className="card__desc"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 1,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {place.summary}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link href={placeHref(place.id)} className="card card--hover">
      <div className="card__media">
        <Photo src={place.image} alt={place.name} fallback={place.name} />
      </div>
      <div className="card__body">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            flexWrap: "wrap",
          }}
        >
          {category ? <span className="tag">{category.name}</span> : null}
          {showRegion && region ? (
            <span className="t-small" style={{ fontSize: "0.6875rem" }}>
              {region.name}
            </span>
          ) : null}
        </div>
        <h3 className="card__title">{place.name}</h3>
        <p
          className="card__desc"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {place.summary}
        </p>
      </div>
    </Link>
  );
}
