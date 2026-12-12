import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import ImageWithFallback from '@/components/ImageWithFallback';
import { TRANSPORT_SECTIONS } from '@/data/transport';
import { IMPORTED_TRANSPORT } from '@/data/importedContent';

const GROUP_LABEL: Record<string, string> = {
  airport: '机场',
  airportTransfer: '机场接驳 / 机场大巴',
  city: '城市交通',
  rail: '铁路',
  intercity: '城际交通',
  card: '交通卡',
  map: '地图',
};

export const metadata: Metadata = {
  title: '韩国交通指南',
  description: '仁川、金浦、金海机场交通、AREX、机场大巴、城市地铁、KTX/SRT、T-money 与 WOWPASS 官方入口。',
};

export default function TransportPage() {
  return (
    <>
      <PageHead
        eyebrow="Transport · 韩国交通"
        title="韩国交通指南"
        lead="机场、机场大巴、AREX、城市交通、城际铁路与交通卡。本站不编造票价、发车时间与运营时间，所有实时信息请通过官方入口确认。"
      />
      <section className="section">
        <div className="container">
          <div className="chip-row mb-lg">
            {TRANSPORT_SECTIONS.map((s) => (
              <a key={s.id} className="chip" href={`#${s.id}`}>{s.title}</a>
            ))}
            <a className="chip" href="#official-details">官方资料补充</a>
          </div>
          <div className="stack-lg">
            {TRANSPORT_SECTIONS.map((section) => (
              <div key={section.id} id={section.id}>
                <div className="section-head">
                  <div><h2 className="h2">{section.title}</h2><p className="small muted mt-sm">{section.subtitle}</p></div>
                </div>
                <div className="grid grid-3">
                  {section.items.map((item) => (
                    <div key={item.name} className="card">
                      <h3 className="h3">{item.name}</h3>
                      <p className="small muted mt-sm">{item.desc}</p>
                      <ul className="small muted mt">
                        {item.detail.map((d) => <li key={d} style={{ padding: '3px 0' }}>· {d}</li>)}
                      </ul>
                      {item.official && (
                        <a className="text-link mt" style={{ display: 'inline-block' }} href={item.official} target="_blank" rel="noopener noreferrer">
                          {item.officialLabel || '官方查询'} ↗
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div id="official-details" className="mt-lg">
            <div className="section-head">
              <div>
                <h2 className="h2">官方资料补充</h2>
                <p className="small muted mt-sm">
                  来自既有韩国旅行资料库的官方入口与实拍配图，图片署名如实标注；票价、班次与运营时间请以官网为准。
                </p>
              </div>
            </div>
            <div className="grid grid-3">
              {IMPORTED_TRANSPORT.map((item) => (
                <div key={item.id} className="card">
                  <ImageWithFallback src={item.image} alt={item.name} ratio="16-9" label={item.name} glyph="⇄" />
                  {item.photoCredit && <div className="tiny muted" style={{ padding: '6px 0 0' }}>图片：{item.photoCredit}</div>}
                  <span className="tag tag-info mt-sm">{GROUP_LABEL[item.group] || item.group}</span>
                  <h3 className="h3 mt-sm">{item.name}</h3>
                  {item.nameEn && <div className="tiny muted">{item.nameEn}</div>}
                  <p className="small muted mt-sm">{item.description}</p>
                  <ul className="small muted mt">
                    {(item.notes || []).map((note) => <li key={note} style={{ padding: '3px 0' }}>· {note}</li>)}
                  </ul>
                  <div className="tiny muted">适用范围：{item.area}</div>
                  <div className="row mt-sm">
                    <a className="btn btn-secondary btn-sm" href={item.official} target="_blank" rel="noopener noreferrer">{item.officialLabel || '官方查询'} ↗</a>
                    {(item.extraLinks || []).map((link) => (
                      <a key={link.url} className="btn btn-ghost btn-sm" href={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
