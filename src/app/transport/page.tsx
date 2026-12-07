import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import Photo from "@/components/Photo";
import { transportItems } from "@/data/transport";
import type { TransportGroup, TransportItem } from "@/data/types";

export const metadata: Metadata = {
  title: "交通指南",
  description:
    "四大机场、机场大巴、机场铁路 AREX、地铁公交、KTX/SRT/ITX、城际巴士、T-money 与 WOWPASS、Naver 与 Kakao 地图，一页看懂韩国交通。",
};

interface GroupMeta {
  key: TransportGroup;
  label: string;
  en: string;
  desc: string;
}

const groups: GroupMeta[] = [
  {
    key: "airport",
    label: "四大机场",
    en: "Airports",
    desc: "仁川、金浦、金海、济州国际机场，分别对应国际、国内与济州航线。",
  },
  {
    key: "airportTransfer",
    label: "机场往返市区",
    en: "Airport Transfers",
    desc: "机场铁路 AREX、机场大巴与出租车，三种进出机场的方式。",
  },
  {
    key: "city",
    label: "城市交通",
    en: "Within the City",
    desc: "地铁、公交与城市内轨道交通，首尔与釜山的骨干网络。",
  },
  {
    key: "rail",
    label: "城际铁路",
    en: "Intercity Rail",
    desc: "KTX、SRT、ITX 与普通列车，连接首尔与各地方城市。",
  },
  {
    key: "intercity",
    label: "城际巴士",
    en: "Intercity Bus",
    desc: "高速巴士与市外巴士，覆盖没有火车站的中小城市。",
  },
  {
    key: "card",
    label: "交通卡与支付",
    en: "Cards & Payment",
    desc: "T-money 与 WOWPASS，地铁公交通用，部分商店也能刷。",
  },
  {
    key: "map",
    label: "地图应用",
    en: "Maps",
    desc: "Naver Map 与 KakaoMap，公交地铁换乘查询最准的两个工具。",
  },
];

function TransportCard({ item }: { item: TransportItem }) {
  return (
    <article className="card" style={{ display: "flex", flexDirection: "column" }}>
      {item.image ? (
        <div className="card__media" style={{ aspectRatio: "16 / 9" }}>
          <Photo
            src={item.image}
            alt={item.name}
            fallback={item.name}
            credit={item.imageCredit}
          />
        </div>
      ) : null}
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
            {item.name}
          </h3>
          {item.nameEn ? (
            <span className="t-small" style={{ fontSize: "0.72rem", flexShrink: 0 }}>
              {item.nameEn}
            </span>
          ) : null}
        </div>

        <p className="t-small" style={{ margin: "0.4rem 0 0", color: "var(--ink-4)" }}>
          {item.area}
        </p>

        <p className="card__desc" style={{ marginTop: "0.75rem" }}>
          {item.description}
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
          {item.notes.map((note) => (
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
            marginTop: "1rem",
            paddingTop: "0.9rem",
            borderTop: "1px solid var(--line)",
          }}
        >
          <a
            href={item.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost btn--sm"
          >
            {item.officialLabel} ↗
          </a>
          {item.extraLinks?.map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost btn--sm"
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function TransportPage() {
  const byGroup = (key: TransportGroup) =>
    transportItems.filter((t) => t.group === key);

  const airportBuses = transportItems.filter((t) => t.isAirportBus);

  return (
    <>
      <PageHeader
        label="Transport"
        title="交通指南"
        description="从落地到散场，把韩国的主要交通方式一次理清。票价、班次与运营时间以各官方页面实时信息为准，本页不写死任何价格与时刻。"
      />

      {/* 机场大巴独立栏目 */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            label="Airport Limousine Bus"
            title="机场大巴专线"
            description="从仁川、金浦机场直达首尔市区各区的巴士线路，适合行李多、不想换乘地铁的情况。"
          />
          <div className="grid grid--2">
            {airportBuses.map((item) => (
              <TransportCard key={item.id} item={item} />
            ))}
            <div className="panel" style={{ alignSelf: "start" }}>
              <h3 className="t-h3" style={{ marginTop: 0 }}>
                怎么选机场交通
              </h3>
              <ul
                style={{
                  margin: "0.9rem 0 0",
                  padding: 0,
                  listStyle: "none",
                  display: "grid",
                  gap: "0.7rem",
                }}
              >
                <li className="t-body" style={{ color: "var(--ink-2)" }}>
                  <strong style={{ color: "var(--ink)" }}>赶时间、行李少</strong>
                  ：机场铁路 AREX 最稳定，全程不用换乘。
                </li>
                <li className="t-body" style={{ color: "var(--ink-2)" }}>
                  <strong style={{ color: "var(--ink)" }}>住酒店、想直达</strong>
                  ：先查机场大巴是否有到你酒店的线路编号。
                </li>
                <li className="t-body" style={{ color: "var(--ink-2)" }}>
                  <strong style={{ color: "var(--ink)" }}>深夜到达或多人同行</strong>
                  ：出租车或包车更省事，注意只在指定候车区上车。
                </li>
              </ul>
              <p className="t-small" style={{ color: "var(--ink-4)", marginTop: "1rem" }}>
                线路与班次会随季节调整，出行前请以机场官网公布的时刻表为准。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 其余交通分组 */}
      {groups
        .filter((g) => g.key !== "airportTransfer")
        .map((g, idx) => {
          const items = byGroup(g.key);
          if (items.length === 0) return null;
          return (
            <section
              key={g.key}
              className={idx % 2 === 1 ? "section section--soft" : "section"}
            >
              <div className="shell">
                <SectionHeading
                  label={g.en}
                  title={g.label}
                  description={g.desc}
                />
                <div className="grid grid--2">
                  {items.map((item) => (
                    <TransportCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            </section>
          );
        })}

      {/* 机场往返其余方式 */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            label="Other Transfers"
            title="机场铁路与出租车"
            description="除了机场大巴，剩下两种进出机场的方式。"
          />
          <div className="grid grid--2">
            {byGroup("airportTransfer")
              .filter((t) => !t.isAirportBus)
              .map((item) => (
                <TransportCard key={item.id} item={item} />
              ))}
          </div>

          <div className="panel" style={{ marginTop: "2rem" }}>
            <h3 className="t-h3" style={{ marginTop: 0 }}>
              关于票价与运营时间
            </h3>
            <p className="t-body" style={{ color: "var(--ink-2)", marginTop: "0.75rem" }}>
              本站的交通信息只写线路走向、换乘方式与官方查询入口。韩国交通的票价、折扣与末班车时间会随年份和季节调整，
              官网信息才是准的。规划行程时建议按下面三个入口核对：
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginTop: "1rem",
              }}
            >
              <a
                href="https://www.seoulmetro.co.kr/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                首尔地铁官方 ↗
              </a>
              <a
                href="https://www.arex.co.kr/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--sm"
              >
                机场铁路 AREX ↗
              </a>
              <a
                href="https://www.letskorail.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--sm"
              >
                韩国铁路 Korail ↗
              </a>
              <a
                href="https://www.busterminal.or.kr/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--sm"
              >
                巴士Terminal 巴士总站 ↗
              </a>
              <Link href="/tools" className="btn btn--ghost btn--sm">
                更多实用工具
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
