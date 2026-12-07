import type { CategorySlug, Place, RegionSlug } from "./types";
import { allSeoulPlaces } from "./places-seoul";
import { busanPlaces } from "./places-busan";
import { jejuPlaces } from "./places-jeju";

export const allPlaces: Place[] = [...allSeoulPlaces, ...busanPlaces, ...jejuPlaces];

export function getPlacesByRegion(region: RegionSlug): Place[] {
  return allPlaces.filter((p) => p.region === region);
}

export function getPlacesByCategory(category: CategorySlug): Place[] {
  return allPlaces.filter((p) => p.category === category);
}

export function getPlace(id: string): Place | undefined {
  return allPlaces.find((p) => p.id === id);
}

/** 关键词搜索：名称、英文名、简介、标签、地址 */
export function searchPlaces(places: Place[], keyword: string): Place[] {
  const k = keyword.trim().toLowerCase();
  if (!k) return places;
  return places.filter((p) =>
    [p.name, p.nameEn ?? "", p.summary, p.address, (p.tags ?? []).join(" ")]
      .join(" ")
      .toLowerCase()
      .includes(k)
  );
}
