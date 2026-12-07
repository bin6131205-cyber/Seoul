import type { KpopChannel, KpopEvent } from "./types";

/** K-pop 官方渠道整合 */
export const kpopChannels: KpopChannel[] = [
  {
    id: "ktown4u",
    name: "Ktown4u",
    category: "专辑店",
    description:
      "面向海外粉丝的韩国专辑与周边电商，支持国际配送，常随专辑提供粉丝签名会应募机会。",
    url: "https://www.ktown4u.com/",
    official: true,
  },
  {
    id: "withmuu",
    name: "Withmuu",
    category: "专辑店",
    description: "韩国线上线下结合的专辑与周边平台，线上可购买官方周边。",
    url: "https://www.withmuu.com/",
    official: true,
  },
  {
    id: "soundwave",
    name: "Soundwave",
    category: "专辑店",
    description: "韩国线下唱片店与线上商城，常有签售活动与限定特典。",
    url: "https://www.sound-wave.co.kr/",
    official: true,
  },
  {
    id: "weverse",
    name: "Weverse",
    category: "粉丝平台",
    description:
      "HYBE 主导的粉丝平台，艺人官方公告、直播、会员与官方周边都在这里发布，也是很多活动的第一手信息源。",
    url: "https://weverse.io/",
    official: true,
  },
  {
    id: "bubble",
    name: "bubble",
    category: "粉丝平台",
    description: "付费订阅式艺人消息平台，可收到艺人发送的文字与语音消息。",
    url: "https://www.bubbleforfans.com/",
    official: true,
  },
  {
    id: "sm-store",
    name: "SMTOWN Official Store",
    category: "官方周边",
    description: "SM Entertainment 官方周边商店。",
    url: "https://www.smtownandstore.com/",
    official: true,
  },
  {
    id: "interpark",
    name: "Interpark Ticket",
    category: "票务",
    description: "韩国主要演出票务平台，演唱会、粉丝见面会多在此发售。",
    url: "https://tickets.interpark.com/",
    official: true,
  },
  {
    id: "yes24-ticket",
    name: "YES24 Ticket",
    category: "票务",
    description: "韩国主要票务平台，演出与签售活动发售入口之一。",
    url: "https://ticket.yes24.com/",
    official: true,
  },
  {
    id: "melon-ticket",
    name: "Melon Ticket",
    category: "票务",
    description: "Melon 旗下票务平台，部分演唱会与音乐节目门票在此发售。",
    url: "https://ticket.melon.com/",
    official: true,
  },
  {
    id: "mnet-plus",
    name: "Mnet Plus",
    category: "音乐节目",
    description: "Mnet 官方平台，音乐节目与选秀相关内容、录影观众申请信息发布处。",
    url: "https://www.mnetplus.world/",
    official: true,
  },
];

/** 追星指南说明条目（非活动） */
export const kpopGuides = [
  {
    id: "album",
    title: "专辑店",
    text: "明洞、弘大、狎鸥亭一带有多家线下唱片店，购买专辑常附带粉丝签名会（签售）应募抽选。线上可优先考虑 Ktown4u、Withmuu、Soundwave 的官方商城，注意区分官方店与代购。",
  },
  {
    id: "merch",
    title: "官方周边",
    text: "官方周边以公司官方商城与 Weverse Shop 为主渠道。演唱会现场通常有周边摊位，热门商品需要提前排队，部分会限定每人购买数量。",
  },
  {
    id: "popup",
    title: "快闪店",
    text: "圣水洞、弘大、江南一带常有艺人或品牌的限定快闪店。快闪店多采用预约制或现场排队，信息一般在品牌与艺人官方社群发布，注意核实是否为官方举办。",
  },
  {
    id: "birthday",
    title: "生日应援",
    text: "粉丝自发的生日应援常见于地铁站广告、咖啡厅杯套与大楼 LED。这类活动属于粉丝行为，不代表官方立场；参与众筹时务必核实发起方与账目公开情况。",
  },
  {
    id: "fansign",
    title: "签售活动",
    text: "签售一般通过指定专辑店购买专辑后抽选名额，中选名单在店铺官方页面公布。必须通过官方渠道购买才有效，私下转让的名额风险很高。",
  },
  {
    id: "music-show",
    title: "音乐节目",
    text: "音乐节目（如 M Countdown、Music Bank 等）的现场观众通常需要提前申请或抽选。请在节目官方渠道确认申请方式，不要相信付费代申请。",
  },
  {
    id: "concert",
    title: "演唱会",
    text: "门票主要在 Interpark、YES24、Melon Ticket 发售，部分场次有海外粉丝购票通道。韩国演出普遍实名制，入场需核对证件，购买转售票有无法入场风险。",
  },
  {
    id: "platform",
    title: "粉丝平台",
    text: "Weverse、bubble 等平台是官方公告的一手来源。追星行程安排请以官方公告为准，不要只依赖粉丝转发的信息。",
  },
];

/**
 * 活动数据
 * --------
 * 说明：此处收录的是「已经官方公布、且有可核实官方页面」的长期性/周期性活动信息，
 * 不虚构具体场次日期。具体场次以官方公告为准。
 * 所有 status 由 eventStatus() 根据真实当前时间计算，过期活动不会显示为进行中。
 */
export const kpopEvents: KpopEvent[] = [
  {
    id: "kyobo-signing",
    name: "专辑购买签售（周期性活动）",
    artist: "各艺人不同，见店铺公告",
    venue: "教保文库光化门店 / Soundwave 等唱片店",
    city: "首尔",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    activityType: "official",
    category: "签售",
    bookingMethod: "在指定唱片店购买活动专辑后参与抽选，中选名单于店铺官网公布",
    officialUrl: "https://www.sound-wave.co.kr/",
    officialAnnouncement: "详情以唱片店官方页面与艺人所属公司公告为准",
    mapQuery: "교보문고 광화문점",
    verification: "渠道为唱片店官方站点；具体场次、艺人与日期以店铺公告为准，本站不预设场次。",
  },
  {
    id: "mnet-plus-audience",
    name: "音乐节目现场观众申请",
    artist: "当期出演艺人",
    venue: "各电视台音乐节目演播厅（首尔）",
    city: "首尔",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    activityType: "official",
    category: "音乐节目",
    bookingMethod: "通过节目官方平台或官方社群申请，名额抽选制",
    officialUrl: "https://www.mnetplus.world/",
    officialAnnouncement: "申请时间与规则见节目官方公告",
    mapQuery: "CJ ENM 센터",
    verification: "入口为 Mnet Plus 官方平台；节目与录制安排以官方公告为准。",
  },
  {
    id: "weverse-notice",
    name: "官方活动公告（持续更新）",
    artist: "Weverse 入驻艺人",
    venue: "线上公告 + 线下场地以公告为准",
    city: "首尔",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    activityType: "official",
    category: "演唱会",
    bookingMethod: "以 Weverse 公告中的购票渠道为准（Interpark / YES24 / Melon Ticket 等）",
    officialUrl: "https://weverse.io/",
    officialAnnouncement: "Weverse 艺人公告板",
    mapQuery: "서울",
    verification: "官方粉丝平台公告；本站不复制具体场次信息，仅提供入口。",
  },
];

export const kpopNotice = [
  "本站不发布未经官方确认的具体场次与开票时间，请以主办方与艺人官方公告为准。",
  "官方活动与粉丝自发活动已明确区分：粉丝应援、众筹不属于官方活动。",
  "过期活动会自动标记为「已结束」，不会显示为进行中。",
  "韩国演出多为实名制，购买转售票可能无法入场，请谨慎。",
];
