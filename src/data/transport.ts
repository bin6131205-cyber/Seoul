export interface TransportSection {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    desc: string;
    detail: string[];
    official?: string;
    officialLabel?: string;
  }[];
}

/** 交通信息只提供结构与官方查询入口，不编造票价、发车时间与运营时间。 */
export const TRANSPORT_SECTIONS: TransportSection[] = [
  {
    id: 'airports',
    title: '机场',
    subtitle: '本项目涉及的三个韩国机场',
    items: [
      {
        name: '仁川国际机场 ICN',
        desc: '首尔主要国际机场，山东三机场飞首尔的主要到达机场。',
        detail: ['T1 / T2 航站楼请按购票信息确认', '市区接驳可选 AREX 机场铁路、机场大巴或出租车', '具体航站楼与柜台请以航司通知为准'],
        official: 'https://www.airport.kr/ap_eng/index.do',
        officialLabel: '仁川机场官网',
      },
      {
        name: '金浦国际机场 GMP',
        desc: '首尔国内航线为主的机场，也有部分国际航线。',
        detail: ['与仁川机场不同，请确认票面机场代码', '地铁 5/9 号线可达', '国际航班数量有限，购票时务必核对'],
        official: 'https://www.airport.kr/',
        officialLabel: '机场官网',
      },
      {
        name: '金海国际机场 PUS',
        desc: '釜山主要机场，连接釜山与新机场交通。',
        detail: ['到达后可选机场大巴、轻轨 + 地铁换乘或出租车', '国际航线航站楼请以现场标识为准'],
        official: 'https://www.airport.co.kr/gimhae/index.do',
        officialLabel: '金海机场官网',
      },
    ],
  },
  {
    id: 'airport-bus',
    title: '机场大巴',
    subtitle: '线路、乘车位置与票价请以机场官网实时公告为准',
    items: [
      {
        name: '仁川机场 → 首尔市区',
        desc: '多条机场大巴线路覆盖明洞、江南、东大门、蚕室等主要区域。',
        detail: ['乘车位置：按航站楼到达层机场大巴站牌指示', '主要停靠：明洞 / 首尔站 / 江南 / 蚕室等（视线路而定）', '线路与票价会调整，请出行前官网确认'],
        official: 'https://www.airport.kr/ap_eng/tps/busList.do',
        officialLabel: '机场大巴查询',
      },
      {
        name: '金海机场 → 釜山市区',
        desc: '机场大巴连接海云台、西面、南浦洞、釜山站等方向。',
        detail: ['乘车位置：到达层大巴站台', '主要停靠：海云台 / 西面 / 釜山站等（视线路而定）', '班次与末班时间请官网查询'],
        official: 'https://www.airport.co.kr/gimhae/index.do',
        officialLabel: '金海机场官网',
      },
      {
        name: '出租车',
        desc: '适合多人或大件行李，费用按里程与时段计算。',
        detail: ['建议使用正规出租车候车区', '韩国出租车一般按计价器收费', '夜间与节假日可能有附加费，以现场计价为准'],
      },
    ],
  },
  {
    id: 'arex',
    title: 'AREX 机场铁路',
    subtitle: '仁川机场连接首尔站，分一般列车与直通列车',
    items: [
      {
        name: 'AREX 一般列车 / 直通列车',
        desc: '仁川机场至首尔站的轨道交通，可在首尔站换乘地铁 1/4 号线。',
        detail: ['直通列车停靠站少，耗时更短', '一般列车停靠站较多，适合前往沿线区域', '运营时间与票价请查询官网'],
        official: 'https://www.arex.or.kr/',
        officialLabel: 'AREX 官网',
      },
    ],
  },
  {
    id: 'city',
    title: '城市交通',
    subtitle: '首尔与釜山市内移动',
    items: [
      {
        name: '首尔地铁',
        desc: '覆盖主要景点与商圈，是首尔最可靠的市内交通方式。',
        detail: ['可用 T-money / WOWPASS 等交通卡', '换乘步行距离可能较长，请预留时间', '末班时间依线路不同，请查询官网'],
        official: 'https://www.seoulmetro.co.kr/',
        officialLabel: '首尔地铁官网',
      },
      {
        name: '釜山地铁',
        desc: '1—4 号线覆盖西面、南浦洞、海云台等主要区域。',
        detail: ['西面站是主要换乘枢纽', '部分景点需地铁转公交', '末班时间请查询官网'],
        official: 'https://www.busanmetro.co.kr/',
        officialLabel: '釜山地铁官网',
      },
      {
        name: '城市公交 / 出租车',
        desc: '地铁到不了的区域可用公交或出租车补充。',
        detail: ['公交上车与下车都可刷卡', '出租车按计价器收费', '导航请用 Naver Map 或 KakaoMap 查询实时路线'],
      },
    ],
  },
  {
    id: 'intercity',
    title: '铁路与城际交通',
    subtitle: '首尔 ↔ 釜山及韩国其他城市',
    items: [
      {
        name: 'KTX',
        desc: '韩国高速铁路，首尔站/龙山站往返釜山站的主要方式。',
        detail: ['车票可在 KORAIL 官网购买', '车票紧张时建议提前预订', '车站与车次请按票面信息确认'],
        official: 'https://www.korail.com/',
        officialLabel: 'KORAIL 官网',
      },
      {
        name: 'SRT',
        desc: '另一条高速铁路，主要停靠水西站等站。',
        detail: ['与 KTX 起点站不同，订票时请注意', '可在 SRT 官网查询班次'],
        official: 'https://etk.srail.kr/',
        officialLabel: 'SRT 官网',
      },
      {
        name: 'ITX / 高速巴士 / 市外巴士',
        desc: '预算更友好的城际选择，覆盖更多中小城市。',
        detail: ['耗时通常长于高铁', '班次与票价请在官方渠道查询'],
        official: 'https://www.korail.com/',
        officialLabel: 'KORAIL 官网',
      },
    ],
  },
  {
    id: 'cards',
    title: '交通卡',
    subtitle: '一张卡走遍地铁、公交与部分便利店',
    items: [
      {
        name: 'T-money',
        desc: '韩国最常用的交通卡，可在便利店购买与充值。',
        detail: ['适用于地铁、公交与部分出租车', '也可在部分便利店消费', '余额与押金规则以官方说明为准'],
        official: 'https://www.tmoney.co.kr/',
        officialLabel: 'T-money 官网',
      },
      {
        name: 'WOWPASS',
        desc: '结合换汇、支付与交通功能的卡片，适合外国游客。',
        detail: ['可在指定机器充值韩元', '支持交通与消费支付', '办理地点与使用范围请查询官网'],
        official: 'https://wowpass.com/',
        officialLabel: 'WOWPASS 官网',
      },
    ],
  },
  {
    id: 'maps',
    title: '地图导航',
    subtitle: '在韩国本地，Naver Map 与 KakaoMap 最可靠',
    items: [
      {
        name: 'Naver Map',
        desc: '韩国本地常用地图，公交/地铁路线准确。',
        detail: ['支持中文界面设置', '站内可直接搜索韩文地点名', '本网站地点卡片均提供 Naver Map 搜索链接'],
        official: 'https://map.naver.com/',
        officialLabel: '打开 Naver Map',
      },
      {
        name: 'KakaoMap',
        desc: '另一主流地图，步行导航与地点搜索体验好。',
        detail: ['可用韩文名称搜索', '本网站地点卡片均提供 KakaoMap 搜索链接'],
        official: 'https://map.kakao.com/',
        officialLabel: '打开 KakaoMap',
      },
    ],
  },
];
