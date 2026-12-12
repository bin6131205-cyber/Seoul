import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import { USEFUL_SITES, SITE_CATEGORIES } from '@/data/usefulSites';

export const metadata: Metadata = {
  title: '韩国实用网站',
  description: '翻译、地图、旅游、交通、购物类韩国实用官方网站大全。',
};

export default function UsefulSitesPage() {
  return (
    <>
      <PageHead
        eyebrow="Useful Links · 实用网站"
        title="韩国实用网站大全"
        lead="只收录名称、用途明确、链接正确的官方网站；不提供未经核实的第三方镜像网址。"
      />
      <section className="section">
        <div className="container">
          {SITE_CATEGORIES.map((cat) => (
            <div key={cat} className="mb-lg">
              <div className="section-head"><div><h2 className="h2">{cat}</h2></div></div>
              <div className="grid grid-3">
                {USEFUL_SITES.filter((s) => s.category === cat).map((s) => (
                  <a key={s.id} className="card card-hover" href={s.url} target="_blank" rel="noopener noreferrer">
                    <div className="row-between">
                      <h3 className="h3">{s.name}</h3>
                      <span className="tag tag-accent">{s.usage}</span>
                    </div>
                    <p className="small muted mt-sm">{s.intro}</p>
                    <div className="tiny muted mt" style={{ wordBreak: 'break-all' }}>{s.url}</div>
                    <span className="text-link mt" style={{ display: 'inline-block' }}>打开网站 ↗</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
