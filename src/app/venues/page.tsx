import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Photo from "@/components/Photo";
import { venues } from "@/data/venues";
import { naverMapUrl, kakaoMapUrl, googleMapUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "演唱会场馆",
  description:
    "首尔、仁川、釜山 10 个主要演唱会场馆：KSPO DOME、Gocheok Sky Dome、蚕室室内体育馆、奥林匹克会馆、YES24 LIVE HALL、INSPIRE ARENA、文鹤体育场、BEXCO、社稷室内体育馆、釜山亚运主体育场。",
};

const cityOrder = ["首尔", "仁川", "釜山"] as const;

export default function VenuesPage() {
  const grouped = cityOrder.map((city) => ({
    city,
    items: venues.filter((v) => v.city === city),
  }));

  return (
    <>
      <PageHeader
        label="Concert Venues"
        title="演唱会场馆"
        description="看演出前先确认是哪一座场馆——首尔的几座场馆集中在奥林匹克公园与蚕室一带，走错门很常见。下面列出地址、最近车站与官方入口。"
      />

      {grouped.map((group, gi) =>
        group.items.length === 0 ? null : (
          <section
            key={group.city}
            className={gi % 2 === 1 ? "section section--soft" : "section"}
          >
            <div className="shell">
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "0.75rem",
                  marginBottom: "1.75rem",
                }}
              >
                <h2 className="t-h2" style={{ margin: 0 }}>
                  {group.city}
                </h2>
                <span className="t-small" style={{ color: "var(--ink-4)" }}>
                  {group.items.length} 座场馆
                </span>
              </div>

              <div className="grid grid--2">
                {group.items.map((venue) => (
                  <article
                    key={venue.id}
                    className="card"
                    style={{ display: "flex", flexDirection: "column" }}
                  >
                    <div className="card__media" style={{ aspectRatio: "16 / 9" }}>
                      <Photo
                        src={venue.image}
                        alt={venue.name}
                        fallback={venue.name}
                        credit={venue.imageCredit}
                      />
                    </div>

                    <div className="card__body" style={{ flex: 1 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "baseline",
                          justifyContent: "space-between",
                          gap: "0.75rem",
                        }}
                      >
                        <h3 className="card__title" style={{ margin: 0 }}>
                          {venue.name}
                        </h3>
                        {venue.capacity ? (
                          <span
                            className="t-small"
                            style={{ fontSize: "0.72rem", flexShrink: 0 }}
                          >
                            {venue.capacity}
                          </span>
                        ) : null}
                      </div>

                      {venue.nameKo ? (
                        <p
                          className="t-small"
                          style={{ margin: "0.35rem 0 0", color: "var(--ink-4)" }}
                        >
                          {venue.nameKo}
                        </p>
                      ) : null}

                      <dl
                        style={{
                          margin: "1rem 0 0",
                          display: "grid",
                          gap: "0.6rem",
                          fontSize: "0.8125rem",
                        }}
                      >
                        <div>
                          <dt
                            className="t-small"
                            style={{ color: "var(--ink-4)", fontSize: "0.7rem" }}
                          >
                            地址
                          </dt>
                          <dd style={{ margin: "0.15rem 0 0", color: "var(--ink-2)" }}>
                            {venue.address}
                            {venue.addressKo ? (
                              <span
                                style={{
                                  display: "block",
                                  color: "var(--ink-4)",
                                  marginTop: "0.15rem",
                                }}
                              >
                                {venue.addressKo}
                              </span>
                            ) : null}
                          </dd>
                        </div>
                        <div>
                          <dt
                            className="t-small"
                            style={{ color: "var(--ink-4)", fontSize: "0.7rem" }}
                          >
                            最近车站
                          </dt>
                          <dd style={{ margin: "0.15rem 0 0", color: "var(--ink-2)" }}>
                            {venue.nearestStation}
                          </dd>
                        </div>
                      </dl>

                      <p
                        className="card__desc"
                        style={{ marginTop: "1rem", color: "var(--ink-2)" }}
                      >
                        {venue.transportNotes}
                      </p>

                      <ul
                        style={{
                          margin: "0.9rem 0 0",
                          padding: 0,
                          listStyle: "none",
                          display: "grid",
                          gap: "0.4rem",
                        }}
                      >
                        {venue.notes.map((note) => (
                          <li
                            key={note}
                            className="t-small"
                            style={{
                              display: "flex",
                              gap: "0.5rem",
                              color: "var(--ink-2)",
                              lineHeight: 1.55,
                            }}
                          >
                            <span style={{ color: "var(--accent)", flexShrink: 0 }}>·</span>
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>

                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "0.5rem",
                          marginTop: "1.1rem",
                          paddingTop: "0.9rem",
                          borderTop: "1px solid var(--line)",
                        }}
                      >
                        <a
                          href={venue.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--primary btn--sm"
                        >
                          官网 ↗
                        </a>
                        <a
                          href={naverMapUrl(venue.mapQuery)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--ghost btn--sm"
                        >
                          Naver 地图
                        </a>
                        <a
                          href={kakaoMapUrl(venue.mapQuery)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--ghost btn--sm"
                        >
                          Kakao 地图
                        </a>
                        <a
                          href={googleMapUrl(venue.mapQuery)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--ghost btn--sm"
                        >
                          Google 地图
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )
      )}

      <section className="section section--soft">
        <div className="shell">
          <div className="panel">
            <h2 className="t-h3" style={{ marginTop: 0 }}>
              购票前确认清单
            </h2>
            <ul
              style={{
                margin: "1rem 0 0",
                padding: 0,
                listStyle: "none",
                display: "grid",
                gap: "0.7rem",
              }}
            >
              <li className="t-body" style={{ color: "var(--ink-2)" }}>
                <strong style={{ color: "var(--ink)" }}>看票面场馆全名</strong>
                ：KSPO DOME、Olympic Hall、Gocheok Sky Dome 是三座不同的建筑，官方名称非常接近。
              </li>
              <li className="t-body" style={{ color: "var(--ink-2)" }}>
                <strong style={{ color: "var(--ink)" }}>确认展厅编号</strong>
                ：BEXCO 的不同活动使用不同展厅，票面会标明。
              </li>
              <li className="t-body" style={{ color: "var(--ink-2)" }}>
                <strong style={{ color: "var(--ink)" }}>查主办方公告</strong>
                ：入场规则、携带物品限制、演出日期变更都以主办方公告为准。
              </li>
              <li className="t-body" style={{ color: "var(--ink-2)" }}>
                <strong style={{ color: "var(--ink)" }}>散场交通要留余量</strong>
                ：大型演出后地铁会限流，步行至相邻车站分流往往更快。
              </li>
            </ul>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginTop: "1.25rem",
              }}
            >
              <Link href="/kpop" className="btn btn--accent btn--sm">
                看 K-pop 活动与追星渠道
              </Link>
              <Link href="/transport" className="btn btn--ghost btn--sm">
                查场馆交通方式
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
