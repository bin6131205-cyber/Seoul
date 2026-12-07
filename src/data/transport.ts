import type { TransportGroup, TransportItem } from "./types";

/**
 * 交通数据原则
 * ------------
 * 1. 只写可公开核实的事实（机场名称、线路名称、换乘方式、官方入口）。
 * 2. 票价、班次、运营时间一律不写死，统一提示到官方页面查询，避免过期信息误导。
 * 3. 机场大巴单列为 isAirportBus，页面中独立成栏。
 */
export const transportItems: TransportItem[] = [
  // ---------------- 机场 ----------------
  {
    id: "icn",
    group: "airport",
    name: "仁川国际机场",
    nameEn: "Incheon International Airport (ICN)",
    description:
      "韩国最大的国际机场，服务首尔首都圈。多数国际航班从这里起降，分为第一航站楼（T1）与第二航站楼（T2），出发前先确认航站楼。",
    area: "首尔 / 首都圈 / 全国",
    notes: [
      "T1 与 T2 之间有免费循环巴士，转机或走错航站楼可以搭乘",
      "从机场到首尔市区主要靠机场铁路 AREX、机场大巴、出租车",
      "入境后可在机场办理 T-money 卡或购买 WOWPASS",
    ],
    officialUrl: "https://www.airport.kr/",
    officialLabel: "仁川国际机场官网",
    image: "/images/transport/icn-terminal2.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（仁川国际机场第二航站楼内景实拍）",
  },
  {
    id: "gmp",
    group: "airport",
    name: "金浦国际机场",
    nameEn: "Gimpo International Airport (GMP)",
    description:
      "位于首尔市区西侧，主要服务韩国国内航线与部分近距离国际航线（如日本、中国部分城市）。离市中心比仁川机场近很多。",
    area: "首尔西部",
    notes: [
      "可乘地铁 5 号线、9 号线、机场铁路以及金浦机场巴士进城",
      "国内航线飞往济州、釜山等地，转国内航班常从这里出发",
      "注意与仁川机场区分，两个机场之间可乘机场铁路 AREX 互通",
    ],
    officialUrl: "https://www.airport.co.kr/gimpo/",
    officialLabel: "金浦国际机场官网",
    image: "/images/transport/gmp-hangang.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（仁川港口国际客运码头实拍）",
  },
  {
    id: "pus",
    group: "airport",
    name: "金海国际机场",
    nameEn: "Gimhae International Airport (PUS)",
    description: "釜山的主要机场，服务釜山与庆尚南道一带，也有国际航线。",
    area: "釜山 / 庆尚南道",
    notes: [
      "可乘釜山金海轻轨换乘地铁 2 号线进城",
      "也有机场巴士与出租车前往海云台、西面等区域",
      "从金海机场到釜山站可乘轻轨换乘地铁或巴士",
    ],
    officialUrl: "https://www.airport.co.kr/gimhae/",
    officialLabel: "金海国际机场官网",
    image: "/images/transport/pus-xsky.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（釜山 X the SKY 观景台实拍）",
  },
  {
    id: "cju",
    group: "airport",
    name: "济州国际机场",
    nameEn: "Jeju International Airport (CJU)",
    description: "进出济州岛的唯一下机场，国内航线密集，也有部分国际航线。",
    area: "济州岛",
    notes: [
      "距济州市区很近，乘公交或打车约 15-20 分钟",
      "租车自驾的话，机场周边有多家租车公司柜台",
      "飞济州岛的国内航班常有行李与登机时间要求，注意提前到达",
    ],
    officialUrl: "https://www.airport.co.kr/jeju/",
    officialLabel: "济州国际机场官网",
    image: "/images/transport/cju-songdo.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（釜山松岛海水浴场实拍）",
  },

  // ---------------- 机场交通 ----------------
  {
    id: "arex",
    group: "airportTransfer",
    name: "机场铁路 AREX",
    nameEn: "Airport Railroad Express",
    description:
      "连接仁川国际机场与首尔站的机场铁路，分为直达列车（Express）与普通列车（All-stop）两种。普通列车沿途停靠金浦机场、弘大入口等站。",
    area: "仁川机场 ↔ 首尔市区",
    notes: [
      "直达列车从仁川机场到首尔站不停靠中途站",
      "普通列车停靠站多，可直达弘大入口、金浦机场等地",
      "票价与班次请在 AREX 官网查询，不同车种价格不同",
      "首尔站可换乘地铁 1、4 号线、KTX 与机场大巴",
    ],
    officialUrl: "https://www.arex.or.kr/",
    officialLabel: "AREX 官网",
    image: "/images/transport/arex-station.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（首尔站周边街景实拍）",
  },
  {
    id: "airport-bus",
    group: "airportTransfer",
    name: "机场大巴",
    nameEn: "Airport Limousine Bus",
    description:
      "从仁川机场、金浦机场直接前往首尔市区各大酒店与区域的机场大巴，按线路编号区分，可省去换乘地铁搬行李的麻烦。",
    area: "仁川 / 金浦机场 ↔ 首尔市各区",
    notes: [
      "线路会因季节和运营情况调整，务必在机场巴士官网确认当前线路",
      "上车地点在机场到达层的巴士站台，按线路编号排队",
      "部分线路支持提前在线购票，部分可现场刷卡或用 T-money 支付",
      "夜间到达时注意末班车时间，必要时改用出租车或 AREX",
    ],
    officialUrl: "https://www.airport.kr/",
    officialLabel: "机场巴士线路查询（仁川机场官网）",
    image: "/images/transport/airport-bus-incheon.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（仁川日本街实拍）",
    extraLinks: [
      { label: "金浦机场巴士", url: "https://www.airport.co.kr/gimpo/" },
    ],
    isAirportBus: true,
  },
  {
    id: "taxi",
    group: "airportTransfer",
    name: "出租车",
    nameEn: "Taxi",
    description:
      "机场到达层外有出租车候车区。首尔出租车分为普通、模范（黑色）与大型出租车，价格不同；深夜有夜间加价。",
    area: "全国机场",
    notes: [
      "请在指定候车区排队上车，不要跟随拉客人员",
      "夜间（一般为 22:00 后）可能加收夜间费用，具体以计价器为准",
      "长途或跨市建议提前确认是否接受，或改用机场大巴",
      "可用 Kakao T 叫车（需韩国手机号或部分支持境外号码）",
    ],
    officialUrl: "https://www.airport.kr/",
    officialLabel: "机场交通信息",
    image: "/images/transport/taxi-hangang.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（首尔清溪川实拍）",
  },

  // ---------------- 城市交通 ----------------
  {
    id: "seoul-metro",
    group: "city",
    name: "首尔地铁",
    nameEn: "Seoul Metro",
    description:
      "首尔都市圈地铁网络密集，覆盖首尔市区与京畿道、仁川。主要运营商为首尔交通公社，另有多个私营与广域线路。",
    area: "首尔 / 京畿道 / 仁川",
    notes: [
      "可用 T-money 卡或单次交通卡乘车，换乘有优惠",
      "站内有多语言标识，主要站点有中文站名",
      "深夜末班车时间各线不同，出行前查线路图",
      "部分线路（如新盆唐线）计价方式与其他线路略有差异",
    ],
    officialUrl: "https://www.seoulmetro.co.kr/",
    officialLabel: "首尔交通公社官网",
    image: "/images/transport/seoul-metro-gwanghwamun.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（首尔光化门实拍）",
  },
  {
    id: "busan-metro",
    group: "city",
    name: "釜山地铁",
    nameEn: "Busan Metro",
    description:
      "釜山地铁由 1、2、3、4 号线以及釜山-金海轻轨组成，覆盖主要景点与商业区。",
    area: "釜山 / 金海",
    notes: [
      "1 号线连接釜山站、南浦洞、西面、海云台方向需换乘 2 号线",
      "可用 T-money 与本地交通卡",
      "金海轻轨与地铁换乘需出站或按指示换乘，注意计费规则",
    ],
    officialUrl: "https://www.humetro.busan.kr/",
    officialLabel: "釜山交通公社官网",
    image: "/images/transport/busan-metro-jungang.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（釜山中央市场实拍）",
  },
  {
    id: "city-bus",
    group: "city",
    name: "城市公交",
    nameEn: "City Bus",
    description:
      "首尔、釜山、济州都有密集的公交网络。首尔公交按颜色区分干线（蓝）、支线（绿）、广域（红）与循环（黄）线路。",
    area: "全国城市",
    notes: [
      "上下车都要刷卡，下车不刷卡可能按最长距离计费",
      "济州岛公交班次间隔较长，建议提前查时刻表",
      "Naver Map / KakaoMap 可查实时到站与换乘路线",
    ],
    officialUrl: "https://map.naver.com/",
    officialLabel: "Naver Map 公交查询",
    image: "/images/transport/city-bus-hangang.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（首尔清溪川实拍）",
  },
  {
    id: "jeju-bus",
    group: "city",
    name: "济州公交",
    nameEn: "Jeju Bus",
    description:
      "济州岛公共交通以公交为主，分为急行巴士、干线巴士与支线巴士，环岛主要靠 101、102 等干线线路。",
    area: "济州岛",
    notes: [
      "班次间隔可能较长，行程安排要留足等车时间",
      "部分景点之间没有直达公交，需换乘或打车",
      "多人同行或想灵活安排，租车自驾更高效",
      "可用 Naver Map 查济州公交路线与到站时间",
    ],
    officialUrl: "https://www.visitjeju.net/",
    officialLabel: "Visit Jeju 交通信息",
    image: "/images/transport/jeju-bus-land.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（济州岛实拍）",
  },

  // ---------------- 铁路 ----------------
  {
    id: "ktx",
    group: "rail",
    name: "KTX",
    nameEn: "Korea Train eXpress",
    description:
      "韩国高速铁路，由 KORAIL 运营，连接首尔、釜山、江陵、木浦等主要城市。首尔到釜山最快约 2.5 小时。",
    area: "全国主要城市",
    notes: [
      "车票可在 KORAIL 官网或车站购买，外国游客可选 KORAIL Pass",
      "热门时段（周末、节假日）建议提前订票",
      "首尔主要出发站为首尔站与龙山站，注意区分",
    ],
    officialUrl: "https://www.letskorail.com/",
    officialLabel: "KORAIL 官网（订票）",
    image: "/images/transport/ktx-changdeokgung.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（首尔昌德宫实拍）",
  },
  {
    id: "srt",
    group: "rail",
    name: "SRT",
    nameEn: "Super Rapid Train",
    description:
      "由 SR 运营的高速列车，从水西站出发，主要服务首尔东南部前往釜山、庆州、木浦方向。",
    area: "首尔水西 ↔ 釜山 / 庆州 / 木浦",
    notes: [
      "SRT 从水西站出发，不是首尔站，订票时注意出发站",
      "与 KTX 部分线路重合，可根据住宿位置选择",
      "车票在 SRT 官网或 App 购买",
    ],
    officialUrl: "https://etk.srail.kr/",
    officialLabel: "SRT 官网（订票）",
    image: "/images/transport/srt-deoksugung.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（首尔德寿宫实拍）",
  },
  {
    id: "itx",
    group: "rail",
    name: "ITX",
    nameEn: "Intercity Train eXpress",
    description:
      "KORAIL 运营的城际列车，包括 ITX-青春、ITX-新村等，速度介于 KTX 与普通列车之间。",
    area: "全国线路",
    notes: [
      "适合不赶时间、想看沿途风景的行程",
      "部分线路为对号入座，部分为自由座，购票时确认",
      "与 KTX 一样可在 KORAIL 官网查询",
    ],
    officialUrl: "https://www.letskorail.com/",
    officialLabel: "KORAIL 官网",
    image: "/images/transport/itx-station.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（仁川港国际客运码头实拍）",
  },
  {
    id: "normal-train",
    group: "rail",
    name: "普通列车",
    nameEn: "Mugunghwa / Nuriro",
    description:
      "KORAIL 的普通列车，包括无穷花号（Mugunghwa）与 Nuriro 等，票价较低但停站更多。",
    area: "全国线路",
    notes: [
      "适合短途与小站行程",
      "车程比 KTX 长，赶时间不建议选择",
      "节假日车票同样紧张，建议提前订",
    ],
    officialUrl: "https://www.letskorail.com/",
    officialLabel: "KORAIL 官网",
    image: "/images/transport/normal-train-railbike.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（济州 Railbike 实拍）",
  },

  // ---------------- 城际交通 ----------------
  {
    id: "express-bus",
    group: "intercity",
    name: "高速巴士",
    nameEn: "Express Bus",
    description:
      "连接主要城市的高速巴士，首尔主要有首尔高速巴士客运站（江南）与东首尔客运站。",
    area: "全国主要城市",
    notes: [
      "从首尔到釜山约 4-5 小时，比 KTX 便宜但时间长",
      "部分线路分为优等（우등）与普通（일반），座椅宽度不同",
      "可在 Kobus 或各客运站官网查询与订票",
    ],
    officialUrl: "https://www.kobus.co.kr/",
    officialLabel: "Kobus 高速巴士订票",
    image: "/images/transport/express-bus-market.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（釜山富田市场实拍）",
  },
  {
    id: "intercity-bus",
    group: "intercity",
    name: "市外巴士",
    nameEn: "Intercity Bus",
    description:
      "连接中小城市与近郊地区的巴士，站点比高速巴士更细。",
    area: "全国线路",
    notes: [
      "适合前往没有火车直达的小城市与景点",
      "班次与票价因线路差异大，需按具体线路查询",
      "部分站点只收现金或本地卡",
    ],
    officialUrl: "https://www.kobus.co.kr/",
    officialLabel: "Kobus 查询",
    image: "/images/transport/intercity-bus-chinatown.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（仁川中国城实拍）",
  },

  // ---------------- 交通卡 ----------------
  {
    id: "tmoney",
    group: "card",
    name: "T-money",
    nameEn: "T-money Card",
    description:
      "韩国最通用的交通卡，可用于地铁、公交、部分出租车与便利店小额支付。可在便利店、地铁站购买与充值。",
    area: "全国通用",
    notes: [
      "地铁站自助机与便利店（CU、GS25、7-Eleven 等）都可购买与充值",
      "换乘优惠需要在规定时间内完成换乘",
      "卡本身有押金或工本费，退卡规则因购买渠道不同",
      "手机 NFC 版 T-money 需韩国手机号，短期游客建议用实体卡",
    ],
    officialUrl: "https://www.t-money.co.kr/",
    officialLabel: "T-money 官网",
    image: "/images/transport/tmoney-market.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（首尔光化门市场实拍）",
  },
  {
    id: "wowpass",
    group: "card",
    name: "WOWPASS",
    nameEn: "WOWPASS Card",
    description:
      "面向外国游客的一体化卡，兼具换汇、支付与交通卡功能。可在机场与市区自助机办理，用外币现金或银行卡充值。",
    area: "首尔 / 釜山 / 济州等主要城市",
    notes: [
      "可在自助机用多种外币现金充值，也可绑定银行卡",
      "部分自助机支持中文界面",
      "交通功能实际使用 T-money 系统，与 T-money 用法一致",
      "发卡与充值手续费以官网为准",
    ],
    officialUrl: "https://www.wowpass.io/",
    officialLabel: "WOWPASS 官网",
    image: "/images/transport/wowpass-tower.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（釜山塔实拍）",
  },

  // ---------------- 地图 ----------------
  {
    id: "naver-map",
    group: "map",
    name: "Naver Map",
    nameEn: "네이버 지도",
    description:
      "韩国使用最广的地图服务，公交、地铁、步行与驾车路线准确度高，支持实时到站与街景。",
    area: "全国",
    notes: [
      "在韩国比 Google Maps 更准确，路线规划首选",
      "支持中文界面与中文搜索，但部分地点仍建议用韩文名搜索",
      "可收藏地点并同步到账号",
    ],
    officialUrl: "https://map.naver.com/",
    officialLabel: "Naver Map",
    image: "/images/transport/naver-map-cruise.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（釜山松岛海上缆车实拍）",
  },
  {
    id: "kakao-map",
    group: "map",
    name: "KakaoMap",
    nameEn: "카카오맵",
    description:
      "韩国另一款主流地图，与 Kakao T 叫车服务联动，查路线、看店铺信息都很方便。",
    area: "全国",
    notes: [
      "与 Kakao T 打车 App 打通，可直接从地图叫车",
      "店铺信息与营业时间更新较及时",
      "同样建议用韩文关键词搜索更精确",
    ],
    officialUrl: "https://map.kakao.com/",
    officialLabel: "KakaoMap",
    image: "/images/transport/kakao-map-gamcheon.jpg",
    imageCredit: "韩国旅游发展局 Visit Korea（釜山甘川文化村实拍）",
  },
];

export const transportGroups: { key: TransportGroup; title: string; subtitle: string }[] = [
  { key: "airport", title: "机场", subtitle: "四个主要机场的定位与进城方式" },
  {
    key: "airportTransfer",
    title: "机场交通",
    subtitle: "机场铁路、机场大巴与出租车",
  },
  { key: "city", title: "城市交通", subtitle: "地铁与公交" },
  { key: "rail", title: "铁路", subtitle: "KTX、SRT、ITX 与普通列车" },
  { key: "intercity", title: "城际交通", subtitle: "高速巴士与市外巴士" },
  { key: "card", title: "交通卡", subtitle: "T-money 与 WOWPASS" },
  { key: "map", title: "地图", subtitle: "Naver Map 与 KakaoMap" },
];

export function getTransportByGroup(group: TransportGroup) {
  return transportItems.filter((t) => t.group === group);
}

export const airportBusItem = transportItems.find((t) => t.isAirportBus);
