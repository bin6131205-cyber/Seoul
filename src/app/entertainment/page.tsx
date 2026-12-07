import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { companies, companyNotice } from "@/data/companies";
import { naverMapUrl, kakaoMapUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "娱乐公司",
  description:
    "16 家韩国主要娱乐公司名录与官方入口。公司总部属于办公场所，不对外开放参观，想看艺人请走官方渠道的公开活动。",
};

export default function EntertainmentPage() {
  return (
    <>
      <PageHeader
        label="Entertainment Companies"
        title="娱乐公司"
        description="SM、JYP、YG、HYBE 等 16 家韩国主要娱乐公司的官方入口与公开信息渠道。这里的地址只作定位参考——总部大楼不是景点。"
      />

      {/* 重要提示 */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="shell">
          <div
            className="panel"
            style={{
              background: "var(--accent-soft)",
              borderColor: "var(--accent)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "0.85rem",
                alignItems: "flex-start",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  flexShrink: 0,
                  width: "1.5rem",
                  height: "1.5rem",
                  borderRadius: "999px",
                  background: "var(--accent)",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontSize: "0.875rem",
                  fontWeight: 700,
                  marginTop: "0.1rem",
                }}
              >
                !
              </span>
              <div>
                <h2 className="t-h3" style={{ margin: 0 }}>
                  先读这一段
                </h2>
                <p
                  className="t-body"
                  style={{ color: "var(--ink-2)", marginTop: "0.6rem" }}
                >
                  {companyNotice}
                </p>
                <p
                  className="t-small"
                  style={{ color: "var(--ink-3)", marginTop: "0.7rem" }}
                >
                  想去见艺人，正规路径是：官方演唱会社、签售会与粉丝见面会（这些是售票的公开活动），以及公司官网与艺人官方社群发布的公开行程。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 公司名录 */}
      <section className="section">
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
              公司名录
            </h2>
            <span className="t-small" style={{ color: "var(--ink-4)" }}>
              共 {companies.length} 家
            </span>
          </div>

          <div className="grid grid--2">
            {companies.map((c) => (
              <article key={c.id} className="card">
                <div className="card__body">
                  <h3 className="card__title" style={{ margin: 0 }}>
                    {c.name}
                  </h3>
                  {c.nameKo ? (
                    <p
                      className="t-small"
                      style={{ margin: "0.3rem 0 0", color: "var(--ink-4)" }}
                    >
                      {c.nameKo}
                    </p>
                  ) : null}

                  <p className="card__desc" style={{ marginTop: "0.85rem" }}>
                    {c.intro}
                  </p>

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
                        办公地址（不可参观）
                      </dt>
                      <dd style={{ margin: "0.15rem 0 0", color: "var(--ink-2)" }}>
                        {c.address}
                      </dd>
                    </div>
                    {c.artists ? (
                      <div>
                        <dt
                          className="t-small"
                          style={{ color: "var(--ink-4)", fontSize: "0.7rem" }}
                        >
                          艺人信息
                        </dt>
                        <dd style={{ margin: "0.15rem 0 0", color: "var(--ink-2)" }}>
                          {c.artists}
                        </dd>
                      </div>
                    ) : null}
                    <div>
                      <dt
                        className="t-small"
                        style={{ color: "var(--ink-4)", fontSize: "0.7rem" }}
                      >
                        公开活动信息
                      </dt>
                      <dd style={{ margin: "0.15rem 0 0", color: "var(--ink-2)" }}>
                        {c.activityNote}
                      </dd>
                    </div>
                  </dl>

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
                      href={c.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary btn--sm"
                    >
                      官网 ↗
                    </a>
                    <a
                      href={naverMapUrl(c.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--ghost btn--sm"
                    >
                      Naver 地图
                    </a>
                    <a
                      href={kakaoMapUrl(c.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--ghost btn--sm"
                    >
                      Kakao 地图
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
