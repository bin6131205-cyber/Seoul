import type { FlightQuery, HotelQuery } from '@/lib/types';
import { airportByCode } from '@/data/airports';

export interface SearchPlatform {
  id: string;
  name: string;
  short: string;
  color: string;
  homepage: string;
  /** How many of the query fields the generated link is known to prefill */
  prefill: 'full' | 'partial' | 'manual';
  note: string;
}

export const FLIGHT_PLATFORMS: SearchPlatform[] = [
  {
    id: 'qunar',
    name: '去哪儿旅行',
    short: '去哪儿',
    color: '#3b7de0',
    homepage: 'https://flight.qunar.com/',
    prefill: 'full',
    note: '出发地、目的地、日期与机场三字码可带入',
  },
  {
    id: 'ctrip',
    name: '携程旅行',
    short: '携程',
    color: '#2f7de1',
    homepage: 'https://flights.ctrip.com/',
    prefill: 'full',
    note: '出发地、目的地、日期、人数与舱位可带入',
  },
  {
    id: 'ly',
    name: '同程旅行',
    short: '同程',
    color: '#1b9a7a',
    homepage: 'https://www.ly.com/flights/',
    prefill: 'partial',
    note: '航线与日期按平台地址格式带入；人数请在平台内确认',
  },
  {
    id: 'fliggy',
    name: '飞猪旅行',
    short: '飞猪',
    color: '#ff7a1a',
    homepage: 'https://sjipiao.fliggy.com/',
    prefill: 'partial',
    note: '航线与日期按平台地址格式带入；机场与人数请在平台内确认',
  },
];

export const HOTEL_PLATFORMS: SearchPlatform[] = [
  {
    id: 'ctrip',
    name: '携程旅行',
    short: '携程',
    color: '#2f7de1',
    homepage: 'https://hotels.ctrip.com/',
    prefill: 'partial',
    note: '城市与入住日期尝试带入，区域与房型请在平台内补充',
  },
  {
    id: 'qunar',
    name: '去哪儿旅行',
    short: '去哪儿',
    color: '#3b7de0',
    homepage: 'https://hotel.qunar.com/',
    prefill: 'partial',
    note: '城市与入住日期尝试带入，其他条件请在平台内补充',
  },
  {
    id: 'ly',
    name: '同程旅行',
    short: '同程',
    color: '#1b9a7a',
    homepage: 'https://hotel.ly.com/',
    prefill: 'partial',
    note: '城市与入住日期尝试带入',
  },
  {
    id: 'fliggy',
    name: '飞猪旅行',
    short: '飞猪',
    color: '#ff7a1a',
    homepage: 'https://hotel.fliggy.com/',
    prefill: 'partial',
    note: '城市与入住日期尝试带入',
  },
  {
    id: 'agoda',
    name: 'Agoda',
    short: 'Agoda',
    color: '#5b4bb7',
    homepage: 'https://www.agoda.com/',
    prefill: 'full',
    note: '城市、入住退房日期与人数可带入',
  },
  {
    id: 'booking',
    name: 'Booking.com',
    short: 'Booking',
    color: '#133b8f',
    homepage: 'https://www.booking.com/',
    prefill: 'full',
    note: '城市、入住退房日期、人数与房间数可带入',
  },
  {
    id: 'airbnb',
    name: 'Airbnb',
    short: 'Airbnb',
    color: '#e33c55',
    homepage: 'https://www.airbnb.com/',
    prefill: 'full',
    note: '城市、入住退房日期与人数可带入',
  },
];

function buildUrl(base: string, params: Record<string, string | number | undefined>) {
  const usp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') usp.set(k, String(v));
  });
  const q = usp.toString();
  return q ? `${base}?${q}` : base;
}

const CITY_CODE: Record<string, string> = {
  seoul: 'SEL',
  busan: 'PUS',
  '首尔': 'SEL',
  '釜山': 'PUS',
};

/** 生成机票平台搜索跳转链接（非实时报价） */
export function flightSearchUrl(platformId: string, q: FlightQuery): string {
  const from = airportByCode(q.from);
  const to = airportByCode(q.to);
  const fromCity = from?.city || q.from;
  const toCity = to?.city || q.to;
  const toCode = to?.code || q.to;
  const dep = q.departDate;
  const ret = q.returnDate;
  const isRound = q.tripType === 'round';

  switch (platformId) {
    case 'qunar': {
      const base = isRound
        ? 'https://flight.qunar.com/site/roundtrip_list.htm'
        : 'https://flight.qunar.com/site/oneway_list.htm';
      return buildUrl(base, {
        searchDepartureAirport: fromCity,
        searchArrivalAirport: toCity,
        searchDepartureTime: dep,
        searchArrivalTime: isRound ? ret : dep,
        nextNDays: 0,
        startSearch: 'true',
        fromCode: q.from,
        toCode: toCode,
        from: 'qunarindex',
        lowestPrice: 'null',
      });
    }
    case 'ctrip': {
      const base = `https://flights.ctrip.com/online/list/${isRound ? 'round' : 'oneway'}-${q.from.toLowerCase()}-${toCode.toLowerCase()}`;
      return buildUrl(base, {
        depdate: dep,
        ...(isRound ? { returndate: ret } : {}),
        cabin: 'Y_S_C_F',
        adult: q.adults,
        child: q.children,
        infant: 0,
        containstax: 1,
      });
    }
    case 'ly': {
      const base = `https://www.ly.com/flights/itinerary/${isRound ? 'round' : 'oneway'}/${q.from}-${toCode}`;
      return buildUrl(base, { date: dep, ...(isRound ? { backdate: ret } : {}) });
    }
    case 'fliggy': {
      return buildUrl('https://sjipiao.fliggy.com/flight_search_result.htm', {
        tripType: isRound ? 1 : 0,
        depCity: q.from,
        arrCity: CITY_CODE[q.to] || toCode,
        depDate: dep,
        ...(isRound ? { arrDate: ret } : {}),
        depCityName: fromCity,
        arrCityName: toCity,
      });
    }
    default:
      return FLIGHT_PLATFORMS.find((p) => p.id === platformId)?.homepage || '#';
  }
}

/** 生成住宿平台搜索跳转链接（非实时房价） */
export function hotelSearchUrl(platformId: string, q: HotelQuery): string {
  const cityName = q.city === 'seoul' ? 'Seoul' : 'Busan';
  const cityCn = q.city === 'seoul' ? '首尔' : '釜山';
  const code = CITY_CODE[q.city] || 'SEL';
  const adults = Math.max(1, q.guests);
  const rooms = Math.max(1, q.rooms);

  switch (platformId) {
    case 'ctrip':
      return buildUrl('https://hotels.ctrip.com/hotels/list', {
        city: cityCn,
        checkin: q.checkIn,
        checkout: q.checkOut,
      });
    case 'qunar':
      return buildUrl(`https://hotel.qunar.com/city/${code.toLowerCase()}/`, {
        fromDate: q.checkIn,
        toDate: q.checkOut,
        q: q.area || cityCn,
      });
    case 'ly':
      return buildUrl(`https://hotel.ly.com/hotel-${code}/`, {
        checkin: q.checkIn,
        checkout: q.checkOut,
      });
    case 'fliggy':
      return buildUrl('https://hotel.fliggy.com/hotel_list.htm', {
        city: cityCn,
        checkIn: q.checkIn,
        checkOut: q.checkOut,
      });
    case 'agoda':
      return buildUrl('https://www.agoda.com/search', {
        text: q.area ? `${q.area} ${cityName}` : cityName,
        checkIn: q.checkIn.replaceAll('-', '/'),
        checkOut: q.checkOut.replaceAll('-', '/'),
        adults,
        rooms,
      });
    case 'booking':
      return buildUrl('https://www.booking.com/searchresults.zh-cn.html', {
        ss: q.area ? `${q.area} ${cityName}` : cityName,
        checkin: q.checkIn,
        checkout: q.checkOut,
        group_adults: adults,
        no_rooms: rooms,
        group_children: 0,
      });
    case 'airbnb':
      return buildUrl(`https://www.airbnb.com/s/${cityName}/homes`, {
        checkin: q.checkIn,
        checkout: q.checkOut,
        adults,
      });
    default:
      return HOTEL_PLATFORMS.find((p) => p.id === platformId)?.homepage || '#';
  }
}

/** 地图导航链接：使用关键词搜索，避免伪造具体坐标 */
export function naverMapUrl(query: string): string {
  return `https://map.naver.com/p/search/${encodeURIComponent(query)}`;
}
export function kakaoMapUrl(query: string): string {
  return `https://map.kakao.com/link/search/${encodeURIComponent(query)}`;
}
