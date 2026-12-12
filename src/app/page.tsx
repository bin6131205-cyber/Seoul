import Link from 'next/link';
import ImageWithFallback from '@/components/ImageWithFallback';
import { href, fullHref, todayISO, addDaysISO } from '@/lib/utils';

const FEATURES = [
  { icon: '✈', title: '机票查询与比价', desc: '山东三机场飞首尔/釜山，一次输入，四平台搜索入口。', path: '/flights' },
  { icon: '⌂', title: '住宿查询与比价', desc: '首尔与釜山住宿，多平台入口与总价对比。', path: '/hotels' },
  { icon: '▤', title: '旅行计划管理', desc: '创建计划、安排每日行程、管理预算与清单。', path: '/plans' },
  { icon: '◍', title: '首尔旅行指南', desc: '明洞、圣水、弘大、江南等 26 个街区与景点。', path: '/guide/seoul' },
  { icon: '◈', title: '釜山旅行指南', desc: '海云台、南浦洞、甘川文化村等 12 个地点。', path: '/guide/busan' },
  { icon: '◇', title: '韩国购物指南', desc: 'Daiso、Olive Young 购物攻略与门店查询。', path: '/shopping' },
  { icon: '✧', title: '演唱会追星指南', desc: '场馆与娱乐公司信息，规划追星路线。', path: '/venues' },
  { icon: '◫', title: '韩国交通指南', desc: '机场、AREX、地铁、KTX 与交通卡官方入口。', path: '/transport' },
];

export default function HomePage() {
  const today = todayISO();
  const later = addDaysISO(today, 5);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Korea Travel Platform</span>
            <h1>Seoul</h1>
            <p className="subtitle">
              从山东出发，把机票、住宿、每日行程、购物清单和预算放在同一份计划里。
              覆盖首尔与釜山，打开就能用，无需注册。
            </p>
            <div className="hero-cta">
              <Link href={href('/flights')} className="btn btn-primary btn-lg">查机票</Link>
              <Link href={href('/hotels')} className="btn btn-secondary btn-lg">比住宿</Link>
              <Link href={href('/plans')} className="btn btn-ghost btn-lg">做计划 →</Link>
            </div>
            <div className="hero-stats">
              <div><strong>3</strong><span>山东出发机场</span></div>
              <div><strong>3</strong><span>韩国到达机场</span></div>
              <div><strong>4+7</strong><span>比价搜索入口</span></div>
              <div><strong>2</strong><span>主要目的地城市</span></div>
            </div>
          </div>
          <div className="hero-photo">
            <ImageWithFallback
              src="/images/cover/seoul.jpg"
              alt="首尔天际线"
              ratio="3-4"
              glyph="◎"
              label="首尔 · 韩国旅游发展局官方实拍"
            />
            <p className="tiny muted mt-sm">图片：韩国旅游发展局 Visit Korea（乐天世界塔与首尔天际线实拍）</p>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="quick-search">
          <div className="row-between" style={{ marginBottom: 14 }}>
            <div className="bold">快速比价</div>
            <span className="tiny muted">一次填写，跳转四个平台搜索</span>
          </div>
          <form action={fullHref('/flights')} method="GET" className="quick-search-grid">
            <div className="field">
              <label htmlFor="home-from">出发机场</label>
              <select id="home-from" name="from" className="select" defaultValue="YNT">
                <option value="YNT">烟台 YNT</option>
                <option value="TNA">济南 TNA</option>
                <option value="TAO">青岛 TAO</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="home-to">到达机场</label>
              <select id="home-to" name="to" className="select" defaultValue="ICN">
                <option value="ICN">首尔仁川 ICN</option>
                <option value="GMP">首尔金浦 GMP</option>
                <option value="PUS">釜山金海 PUS</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="home-date">出发日期</label>
              <input id="home-date" name="departDate" type="date" className="input" defaultValue={today} min={today} />
            </div>
            <div className="field">
              <label htmlFor="home-ret">返程日期（可选）</label>
              <input id="home-ret" name="returnDate" type="date" className="input" defaultValue={later} min={today} />
            </div>
            <button className="btn btn-primary btn-lg" type="submit">搜索机票</button>
          </form>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>你需要的功能，都在这里</h2>
              <p>不是宣传卡片，每一项都可以点进去实际使用。</p>
            </div>
          </div>
          <div className="grid grid-4">
            {FEATURES.map((f) => (
              <Link key={f.path} href={href(f.path)} className="feature-card">
                <span className="feature-icon" aria-hidden="true">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <span className="arrow">进入 →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>选择目的地</h2>
              <p>首尔与釜山，两种截然不同的韩国旅行节奏。</p>
            </div>
          </div>
          <div className="grid grid-2">
            <Link href={href('/guide/seoul')} className="card card-hover">
              <ImageWithFallback src="/images/seoul/gyeongbokgung.jpg" alt="首尔景福宫" ratio="16-9" glyph="◎" label="首尔" />
              <h3 className="mt">首尔 Seoul</h3>
              <p className="small muted mt-sm">宫殿、韩屋、美妆购物与咖啡馆街区；适合第一次到韩国、购物与追星行程。</p>
              <span className="text-link mt" style={{ display: 'inline-block' }}>查看首尔攻略 →</span>
            </Link>
            <Link href={href('/guide/busan')} className="card card-hover">
              <ImageWithFallback src="/images/busan/haeundae.jpg" alt="釜山海云台" ratio="16-9" glyph="◈" label="釜山" />
              <h3 className="mt">釜山 Busan</h3>
              <p className="small muted mt-sm">海云台、广安里、甘川文化村与海鲜市场；适合看海、慢走与拍照。</p>
              <span className="text-link mt" style={{ display: 'inline-block' }}>查看釜山攻略 →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>出发前先做什么</h2>
              <p>建议按这个顺序：比价 → 建计划 → 排行程 → 列清单。</p>
            </div>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <span className="tag tag-accent">STEP 01</span>
              <h3 className="h3 mt">比价与下单</h3>
              <p className="small muted mt-sm">在机票与住宿页面填写一次条件，再分别打开平台搜索。实际价格以平台为准。</p>
              <Link className="text-link mt" style={{ display: 'inline-block' }} href={href('/flights')}>去查机票 →</Link>
            </div>
            <div className="card">
              <span className="tag tag-accent">STEP 02</span>
              <h3 className="h3 mt">建立旅行计划</h3>
              <p className="small muted mt-sm">生成专属分享链接，把想去的地点、航班和酒店都放进同一份计划。</p>
              <Link className="text-link mt" style={{ display: 'inline-block' }} href={href('/plans')}>创建计划 →</Link>
            </div>
            <div className="card">
              <span className="tag tag-accent">STEP 03</span>
              <h3 className="h3 mt">准备行前清单</h3>
              <p className="small muted mt-sm">护照、机票、交通卡、转换插头、药品，逐项勾选并记录谁负责。</p>
              <Link className="text-link mt" style={{ display: 'inline-block' }} href={href('/checklist')}>打开清单 →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
