import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import ToolsExplorer from "@/components/ToolsExplorer";
import { toolSites, toolCategories } from "@/data/tools";

export const metadata: Metadata = {
  title: "实用工具",
  description:
    "21 个韩国旅行实用网站：翻译、地图、旅游资讯、交通订票、演出购票与购物，全部为官方域名。",
};

export default function ToolsPage() {
  return (
    <>
      <PageHeader
        label="Useful Tools"
        title="实用网站与 App"
        description="翻译、地图、订票、购物——这些是每天都会打开的页面。全部收录官方站点，不放第三方转载与代购链接。"
      />

      <section className="section">
        <div className="shell">
          <ToolsExplorer />
        </div>
      </section>

      <section className="section section--soft">
        <div className="shell">
          <SectionHeading
            label="Categories"
            title="按用途分类"
            description="每类里挑一个最常用的记住就够了。"
          />

          <div className="grid grid--3">
            {toolCategories.map((c) => {
              const items = toolSites.filter((t) => t.category === c);
              return (
                <div key={c} className="panel">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      gap: "0.5rem",
                    }}
                  >
                    <h3 className="t-h3" style={{ marginTop: 0 }}>
                      {c}
                    </h3>
                    <span className="t-small" style={{ color: "var(--ink-4)" }}>
                      {items.length}
                    </span>
                  </div>
                  <ul
                    style={{
                      margin: "0.9rem 0 0",
                      padding: 0,
                      listStyle: "none",
                      display: "grid",
                      gap: "0.55rem",
                    }}
                  >
                    {items.map((t) => (
                      <li key={t.id}>
                        <a
                          href={t.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "block",
                            fontSize: "0.875rem",
                            color: "var(--ink-2)",
                            lineHeight: 1.4,
                          }}
                        >
                          <strong style={{ color: "var(--ink)" }}>{t.name}</strong>
                          <span style={{ color: "var(--ink-4)" }}>
                            {" "}
                            — {t.purpose}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div
            className="panel"
            style={{ marginTop: "2rem", background: "var(--accent-soft)", borderColor: "var(--accent)" }}
          >
            <h2 className="t-h3" style={{ marginTop: 0 }}>
              关于链接
            </h2>
            <p className="t-body" style={{ color: "var(--ink-2)", marginTop: "0.7rem" }}>
              本页所有链接都指向各机构与平台的官方域名，写入数据文件前逐条验证过可达性。
              我们不收录代购、黄牛、票务代购或内容搬运站点——这些在韩国旅游场景里是主要的踩坑来源。
            </p>
            <p className="t-small" style={{ color: "var(--ink-3)", marginTop: "0.7rem" }}>
              官网地址偶有调整，若某个链接失效，请在对应的官方渠道搜索最新入口。
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
