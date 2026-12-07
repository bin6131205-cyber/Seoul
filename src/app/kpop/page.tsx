import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import { kpopChannels, kpopEvents, kpopGuides, kpopNotice } from "@/data/kpop";
import { eventStatus, formatDate, naverMapUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "K-pop 追星",
  description:
    "韩国官方追星渠道汇总：专辑店与签售、官方周边、快闪店、音乐节目、演唱会购票，并明确区分官方活动与粉丝自发活动。",
};

const statusMeta = {
  upcoming: { label: "即将开始", color: "var(--accent)" },
  ongoing: { label: "进行中", color: "#3f7d52" },
  expired: { label: "已结束", color: "var(--ink-4)" },
} as const;

export default function KpopPage() {
  const now = new Date();

  const official = kpopEvents.filter((e) => e.activityType === "official");
  const fan = kpopEvents.filter((e) => e.activityType === "fan");

  const channelGroups = Array.from(
    new Set(kpopChannels.map((c) => c.category))
  );

  return (
    <>
      <PageHeader
        label="K-pop"
        title="K-pop 追星指南"
        description="追星的信息源比行程本身更重要。这一页只收录有官方入口的渠道与活动类型，官方活动和粉丝自发活动分开列，过期活动自动标为已结束。"
      />

      {/* 须知 */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="shell">
          <div className="panel">
            <h2 className="t-h3" style={{ marginTop: 0 }}>
              四条基本规则
            </h2>
            <ul
              style={{
                margin: "1rem 0 0",
                padding: 0,
                listStyle: "none",
                display: "grid",
                gap: "0.6rem",
              }}
            >
              {kpopNotice.map((n) => (
                <li
                  key={n}
                  className="t-body"
                  style={{
                    display: "flex",
                    gap: "0.55rem",
                    color: "var(--ink-2)",
                    lineHeight: 1.6,
                  }}
                >
                  <span style={{ color: "var(--accent)", flexShrink: 0 }}>·</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 官方活动 */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            label="Official Events"
            title="官方活动与信息入口"
            description="以下是有官方页面可核实的周期性活动与公告入口。具体场次、日期与开票时间以对应官方公告为准。"
          />

          <div className="grid grid--2">
            {official.map((e) => {
              const st = eventStatus(e.startDate, e.endDate, now);
              const meta = statusMeta[st];
              return (
                <article key={e.id} className="card">
                  <div className="card__body">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        flexWrap: "wrap",
                      }}
                    >
                      <span className="tag" style={{ color: meta.color }}>
                        {meta.label}
                      </span>
                      <span className="tag">官方活动</span>
                      <span className="tag">{e.category}</span>
                    </div>

                    <h3 className="card__title" style={{ margin: "0.85rem 0 0" }}>
                      {e.name}
                    </h3>

                    <dl
                      style={{
                        margin: "1rem 0 0",
                        display: "grid",
                        gap: "0.55rem",
                        fontSize: "0.8125rem",
                      }}
                    >
                      <div>
                        <dt
                          className="t-small"
                          style={{ color: "var(--ink-4)", fontSize: "0.7rem" }}
                        >
                          艺人
                        </dt>
                        <dd style={{ margin: "0.15rem 0 0", color: "var(--ink-2)" }}>
                          {e.artist}
                        </dd>
                      </div>
                      <div>
                        <dt
                          className="t-small"
                          style={{ color: "var(--ink-4)", fontSize: "0.7rem" }}
                        >
                          地点
                        </dt>
                        <dd style={{ margin: "0.15rem 0 0", color: "var(--ink-2)" }}>
                          {e.venue}（{e.city}）
                        </dd>
                      </div>
                      <div>
                        <dt
                          className="t-small"
                          style={{ color: "var(--ink-4)", fontSize: "0.7rem" }}
                        >
                          参与方式
                        </dt>
                        <dd style={{ margin: "0.15rem 0 0", color: "var(--ink-2)" }}>
                          {e.bookingMethod}
                        </dd>
                      </div>
                      <div>
                        <dt
                          className="t-small"
                          style={{ color: "var(--ink-4)", fontSize: "0.7rem" }}
                        >
                          周期
                        </dt>
                        <dd style={{ margin: "0.15rem 0 0", color: "var(--ink-2)" }}>
                          {formatDate(e.startDate)} — {formatDate(e.endDate)}
                        </dd>
                      </div>
                    </dl>

                    <p
                      className="t-small"
                      style={{
                        marginTop: "1rem",
                        color: "var(--ink-3)",
                        background: "var(--sand)",
                        padding: "0.65rem 0.8rem",
                        borderRadius: "8px",
                        lineHeight: 1.6,
                      }}
                    >
                      <strong>来源核实：</strong>
                      {e.verification}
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
                        href={e.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary btn--sm"
                      >
                        {e.officialAnnouncement} ↗
                      </a>
                      {e.mapQuery && e.city !== "线上" ? (
                        <a
                          href={naverMapUrl(e.mapQuery)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--ghost btn--sm"
                        >
                          Naver 地图
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 粉丝自发活动 */}
      <section className="section section--soft">
        <div className="shell">
          <SectionHeading
            label="Fan-organized"
            title="粉丝自发活动"
            description="这一类由粉丝组织，不是官方活动，参与前务必核实发起方与信息真伪。"
          />

          {fan.length === 0 ? (
            <div className="panel">
              <p className="t-body" style={{ margin: 0, color: "var(--ink-2)" }}>
                目前本站没有收录经过核实的粉丝自发活动条目。
              </p>
              <p
                className="t-small"
                style={{ margin: "0.75rem 0 0", color: "var(--ink-3)" }}
              >
                粉丝应援、生日广告、众筹等属于粉丝行为，不代表官方立场，也常常变动或取消。
                我们只收录能找到官方或主办方确认页面的条目，其余不写入本站，避免误导行程。
              </p>
            </div>
          ) : (
            <div className="grid grid--2">
              {fan.map((e) => {
                const st = eventStatus(e.startDate, e.endDate, now);
                const meta = statusMeta[st];
                return (
                  <article key={e.id} className="card">
                    <div className="card__body">
                      <div
                        style={{
                          display: "flex",
                          gap: "0.5rem",
                          flexWrap: "wrap",
                        }}
                      >
                        <span className="tag" style={{ color: meta.color }}>
                          {meta.label}
                        </span>
                        <span
                          className="tag"
                          style={{
                            background: "var(--accent-soft)",
                            color: "var(--accent-dark)",
                          }}
                        >
                          粉丝自发
                        </span>
                      </div>
                      <h3 className="card__title" style={{ margin: "0.85rem 0 0" }}>
                        {e.name}
                      </h3>
                      <p
                        className="card__desc"
                        style={{ marginTop: "0.75rem", color: "var(--ink-2)" }}
                      >
                        {e.bookingMethod}
                      </p>
                      <p
                        className="t-small"
                        style={{
                          marginTop: "0.9rem",
                          color: "var(--ink-3)",
                          background: "var(--sand)",
                          padding: "0.65rem 0.8rem",
                          borderRadius: "8px",
                          lineHeight: 1.6,
                        }}
                      >
                        <strong>来源核实：</strong>
                        {e.verification}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 官方渠道 */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            label="Official Channels"
            title="官方渠道一览"
            description="追星信息的一手来源都在这里。以下链接均指向各平台官方站点。"
          />

          {channelGroups.map((g) => (
            <div key={g} style={{ marginBottom: "2rem" }}>
              <h3
                className="t-label"
                style={{ margin: "0 0 0.9rem", color: "var(--ink-3)" }}
              >
                {g}
              </h3>
              <div className="grid grid--3">
                {kpopChannels
                  .filter((c) => c.category === g)
                  .map((c) => (
                    <a
                      key={c.id}
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card card--hover"
                      style={{ display: "block" }}
                    >
                      <div className="card__body">
                        <div
                          style={{
                            display: "flex",
                            alignItems: "baseline",
                            justifyContent: "space-between",
                            gap: "0.5rem",
                          }}
                        >
                          <h4
                            className="card__title"
                            style={{ margin: 0, fontSize: "1rem" }}
                          >
                            {c.name}
                          </h4>
                          {c.official ? (
                            <span
                              className="t-small"
                              style={{
                                fontSize: "0.68rem",
                                color: "var(--accent)",
                                flexShrink: 0,
                              }}
                            >
                              官方
                            </span>
                          ) : null}
                        </div>
                        <p
                          className="card__desc"
                          style={{ marginTop: "0.6rem", fontSize: "0.8125rem" }}
                        >
                          {c.description}
                        </p>
                      </div>
                    </a>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 分类指南 */}
      <section className="section section--soft">
        <div className="shell">
          <SectionHeading
            label="Guides"
            title="怎么参与：八类活动"
            description="每种活动的正规参与路径，以及常见的坑。"
          />
          <div className="grid grid--2">
            {kpopGuides.map((g) => (
              <article key={g.id} className="panel">
                <h3 className="t-h3" style={{ marginTop: 0 }}>
                  {g.title}
                </h3>
                <p
                  className="t-body"
                  style={{ color: "var(--ink-2)", marginTop: "0.7rem" }}
                >
                  {g.text}
                </p>
              </article>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              marginTop: "2rem",
            }}
          >
            <Link href="/venues" className="btn btn--primary btn--sm">
              看演出先查场馆 ↗
            </Link>
            <Link href="/entertainment" className="btn btn--ghost btn--sm">
              娱乐公司官方入口
            </Link>
            <Link href="/tools" className="btn btn--ghost btn--sm">
              实用网站与 App
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
