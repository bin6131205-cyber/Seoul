import type { Venue } from '@/lib/types';
import { IMPORTED_VENUES } from '@/data/importedContent';

/** 只收录公开已知的名称、区域与官网；不编造门牌、开放时间与内部信息。 */
const BASE_VENUES: Venue[] = [
  {
    id: 'kspo-dome', name: 'KSPO DOME（首尔奥体体操竞技场）', nameKo: 'KSPO DOME',
    type: '演唱会场馆', region: 'seoul', area: '蚕室 / 奥林匹克公园',
    intro: '韩国大型演唱会与颁奖礼常用场馆之一，位于奥林匹克公园内。',
    address: '首尔松坡区奥林匹克公园一带', station: '地铁 5 号线奥林匹克公园站 / 8 号线梦村土城站',
    website: 'https://www.kspo.or.kr/',
    note: '演出入场规则与周边管制以主办方公告为准',
  },
  {
    id: 'olympic-hall', name: '奥林匹克大厅', nameKo: '올림픽홀',
    type: '演唱会场馆', region: 'seoul', area: '蚕室 / 奥林匹克公园',
    intro: '位于奥林匹克公园的室内演出场馆，规模小于 KSPO DOME。',
    address: '首尔松坡区奥林匹克公园一带', station: '地铁 5 号线奥林匹克公园站',
    website: 'https://www.kspo.or.kr/', note: '座位与入场信息请以票务页面为准',
  },
  {
    id: 'jangchung', name: '奖忠体育馆', nameKo: '장충체육관',
    type: '演唱会场馆', region: 'seoul', area: '奖忠 / 乙支路',
    intro: '位于首尔中区的室内体育馆，常用于演唱会与体育活动。',
    address: '首尔中区奖忠洞一带', station: '地铁 3 号线东国大学站 / 6 号线奖忠站',
    website: 'https://www.seoul.go.kr/', note: '具体入口与交通管制请看出票通知',
  },
  {
    id: 'gocheok', name: '高尺天空巨蛋', nameKo: '고척스카이돔',
    type: '演唱会场馆', region: 'seoul', area: '九老 / 高尺',
    intro: '首尔西部的大型室内巨蛋，棒球比赛与大型演出都会使用。',
    address: '首尔九老区高尺洞一带', station: '地铁 1 号线九老站 / 2 号线高尺巨蛋站',
    website: 'https://www.seoul.go.kr/', note: '演出日公共交通可能延长运营，请以公告为准',
  },
  {
    id: 'bexco', name: 'BEXCO 釜山会展中心', nameKo: '벡스코',
    type: '演唱会场馆', region: 'busan', area: '海云台',
    intro: '釜山主要会展与演出场地，靠近海云台，适合釜山追星行程。',
    address: '釜山海云台区佑洞一带', station: '釜山地铁 2 号线 BEXCO 站',
    website: 'https://www.bexco.co.kr/', note: '展会与演出档期请查官网',
  },
  {
    id: 'hybe', name: 'HYBE', nameKo: '하이브',
    type: '娱乐公司', region: 'seoul', area: '龙山',
    intro: '韩国大型娱乐公司总部之一，周边常有粉丝打卡路线。',
    address: '首尔龙山区一带（总部地址以公司官网为准）', station: '地铁 4/6 号线三角地站 / 1 号线南营站',
    website: 'https://www.hybecorp.com/', note: '总部一般不对外开放参观，请勿打扰办公秩序',
  },
  {
    id: 'sm', name: 'SM Entertainment', nameKo: '에스엠엔터테인먼트',
    type: '娱乐公司', region: 'seoul', area: '圣水',
    intro: '韩国代表性娱乐公司，圣水一带是常见粉丝打卡区域。',
    address: '首尔城东区圣水洞一带', station: '地铁 2 号线圣水站',
    website: 'https://www.smentertainment.com/', note: '内部不对外开放，请只在公共区域活动',
  },
  {
    id: 'jyp', name: 'JYP Entertainment', nameKo: '제이와이피엔터테인먼트',
    type: '娱乐公司', region: 'seoul', area: '江南',
    intro: '韩国代表性娱乐公司之一，位于江南区域。',
    address: '首尔江南区一带（以公司官网为准）', station: '地铁 3 号线新沙站 / 2 号线江南站',
    website: 'https://www.jype.com/', note: '内部不对外开放参观',
  },
  {
    id: 'yg', name: 'YG Entertainment', nameKo: '와이지엔터테인먼트',
    type: '娱乐公司', region: 'seoul', area: '圣水',
    intro: '韩国代表性娱乐公司之一。',
    address: '首尔城东区圣水洞一带（以公司官网为准）', station: '地铁 2 号线圣水站',
    website: 'https://www.ygfamily.com/', note: '内部不对外开放参观',
  },
];

/** 合并已有项目中带官方图片与核实说明的场馆/公司信息，按名称去重。 */
export const VENUES: Venue[] = (() => {
  const merged = [...BASE_VENUES];
  for (const item of IMPORTED_VENUES) {
    const index = merged.findIndex((v) => v.id === item.id || v.name === item.name);
    if (index < 0) merged.push(item);
    else merged[index] = { ...merged[index], ...item, note: item.note || merged[index].note };
  }
  return merged;
})();
