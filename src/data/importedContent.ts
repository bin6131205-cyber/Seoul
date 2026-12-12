/* Generated from the existing Seoul repository. Source attribution preserved. */
import type { Place, Venue, UsefulSite, TransportItem, KpopEvent, KpopChannel, KpopGuide } from '@/lib/types';

export const IMPORTED_PLACES: Place[] = [
  {
    "id": "seoul-myeongdong",
    "name": "明洞",
    "region": "seoul",
    "area": "明洞",
    "category": "购物",
    "description": "首尔最集中的美妆与购物街区，也是第一次来韩国最常落脚的地方。",
    "details": [
      "明洞大街两侧是密集的美妆店、服饰店和街头小吃摊，Olive Young、各大美妆品牌旗舰店基本都能在这里找到。晚上人最多，也最热闹。",
      "从明洞步行可达南山首尔塔缆车站与明洞天主教堂。购物时注意部分店铺对外国游客有退税政策，结账前确认是否能当场退税。"
    ],
    "address": "首尔中区明洞街一带（Myeongdong-gil, Jung-gu）",
    "nearestStation": "地铁 4 号线明洞站 6 号出口",
    "transport": "或 2 号线乙支路入口站 5、6 号出口",
    "image": "/images/seoul/myeongdong.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（明洞圣堂周边实拍）",
    "tags": [
      "美妆",
      "街头小吃",
      "退税"
    ],
    "naverQuery": "명동 서울",
    "kakaoQuery": "명동 서울"
  },
  {
    "id": "seoul-seongsu",
    "name": "圣水洞",
    "region": "seoul",
    "area": "圣水洞",
    "category": "咖啡厅",
    "description": "旧工厂改造成的咖啡厅与品牌快闪店聚集地，首尔当下最热的街区之一。",
    "details": [
      "圣水洞原来是制鞋工厂区，红砖厂房被改造成咖啡厅、选品店和品牌快闪空间。周末快闪店排队很常见，建议先查品牌官方公告再安排。",
      "街区沿圣水洞咖啡街一路延伸到首尔林（Seoul Forest），可以顺路散步。"
    ],
    "address": "首尔城东区圣水洞一带（Seongsu-dong, Seongdong-gu）",
    "nearestStation": "地铁 2 号线圣水站",
    "transport": "或水仁盆唐线首尔林站",
    "image": "/images/seoul/seongsu.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "咖啡",
      "快闪店",
      "选品店"
    ],
    "naverQuery": "성수동 카페거리",
    "kakaoQuery": "성수동 카페거리"
  },
  {
    "id": "seoul-hongdae",
    "name": "弘大",
    "region": "seoul",
    "area": "弘大",
    "category": "购物",
    "description": "年轻人聚集的街区，街头表演、潮流小店与夜生活都集中在这里。",
    "details": [
      "弘大周边聚集了独立品牌、古着店、唱片行和小型演出场地，周末的街头表演（Busking）是这一区的特色。",
      "弘大也是很多独立音乐演出的地点，周边有不少小型 Live House。"
    ],
    "address": "首尔麻浦区弘益大学周边（Hongik-ro, Mapo-gu）",
    "nearestStation": "地铁 2 号线、机场铁路、京义中央线弘大入口站",
    "transport": "地铁 2 号线、机场铁路、京义中央线弘大入口站",
    "image": "/images/seoul/hongdae.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（延南洞街边实拍）",
    "tags": [
      "街头表演",
      "古着",
      "夜生活"
    ],
    "naverQuery": "홍대입구역",
    "kakaoQuery": "홍대입구역"
  },
  {
    "id": "seoul-gangnam",
    "name": "江南",
    "region": "seoul",
    "area": "江南",
    "category": "购物",
    "description": "首尔的商业与时尚中心，百货、品牌旗舰店与办公高楼集中。",
    "details": [
      "江南大道一侧是大型百货与品牌旗舰店，另一侧是写字楼与餐厅。江南站地下商街（Gangnam Underground Shopping Center）可以买到价格相对友好的服饰。",
      "江南也是韩国娱乐公司比较集中的区域之一，但公司总部属于办公场所，不对外开放参观。"
    ],
    "address": "首尔江南区江南大路一带（Gangnam-daero, Gangnam-gu）",
    "nearestStation": "地铁 2 号线、新盆唐线江南站",
    "transport": "地铁 2 号线、新盆唐线江南站",
    "image": "/images/seoul/gangnam.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（江南站与新盆唐线林荫道实拍）",
    "tags": [
      "百货",
      "品牌旗舰店",
      "地下商街"
    ],
    "naverQuery": "강남역",
    "kakaoQuery": "강남역"
  },
  {
    "id": "seoul-apgujeong",
    "name": "狎鸥亭",
    "region": "seoul",
    "area": "狎鸥亭",
    "category": "购物",
    "description": "高端时尚与美容诊所集中的街区，狎鸥亭罗德奥街是核心。",
    "details": [
      "狎鸥亭罗德奥街两侧是设计师品牌店、买手店和高档餐厅，街区氛围比明洞安静。",
      "附近的清潭洞（Cheongdam-dong）有更多奢侈品牌旗舰店与画廊。"
    ],
    "address": "首尔江南区狎鸥亭路、罗德奥街一带（Apgujeong-ro, Gangnam-gu）",
    "nearestStation": "地铁盆唐线狎鸥亭罗德奥站",
    "transport": "地铁盆唐线狎鸥亭罗德奥站",
    "image": "/images/seoul/apgujeong.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（狎鸥亭韩屋村传统瓦墙实拍）",
    "tags": [
      "设计师品牌",
      "买手店",
      "画廊"
    ],
    "naverQuery": "압구정로데오",
    "kakaoQuery": "압구정로데오"
  },
  {
    "id": "seoul-cheongdam",
    "name": "清潭洞",
    "region": "seoul",
    "area": "清潭洞",
    "category": "购物",
    "description": "奢侈品旗舰店、画廊与高档餐厅集中的街区。",
    "details": [
      "清潭洞名品街聚集多家国际奢侈品牌旗舰店，部分旗舰店本身也有值得一看的建筑与陈列。",
      "这一带餐厅与咖啡厅价位偏高，适合安排一顿正式的晚餐。"
    ],
    "address": "首尔江南区清潭洞（Cheongdam-dong, Gangnam-gu）",
    "nearestStation": "地铁 7 号线清潭站",
    "transport": "或盆唐线狎鸥亭罗德奥站",
    "image": "/images/seoul/cheongdam.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（现代百货狎鸥亭本店实拍）",
    "tags": [
      "奢侈品",
      "画廊",
      "高档餐厅"
    ],
    "naverQuery": "청담동 명품거리",
    "kakaoQuery": "청담동 명품거리"
  },
  {
    "id": "seoul-gyeongbokgung",
    "name": "景福宫",
    "region": "seoul",
    "area": "景福宫",
    "category": "景点",
    "description": "朝鲜王朝的正宫，也是首尔最具代表性的宫殿建筑群。",
    "details": [
      "景福宫建于 1395 年，是朝鲜王朝的正宫。勤政殿、庆会楼与香远亭是主要的看点，庆会楼建在水面上，是最常被拍摄的建筑之一。",
      "穿韩服入场在韩国多数宫殿享有免费或优惠入场政策，具体规则请在 Visit Korea 或韩国文化遗产厅页面确认。守门将换岗仪式有固定时间，出发前请查官方公告。"
    ],
    "address": "首尔钟路区社稷路 161（161 Sajik-ro, Jongno-gu）",
    "nearestStation": "地铁 3 号线景福宫站 5 号出口",
    "transport": "或 5 号线光化门站 2 号出口",
    "website": "https://english.visitkorea.or.kr/",
    "image": "/images/seoul/gyeongbokgung.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "宫殿",
      "韩服",
      "换岗仪式"
    ],
    "naverQuery": "경복궁",
    "kakaoQuery": "경복궁"
  },
  {
    "id": "seoul-bukchon",
    "name": "北村韩屋村",
    "region": "seoul",
    "area": "北村韩屋村",
    "category": "景点",
    "description": "保留传统韩屋的坡地街区，可以俯瞰首尔老城屋顶。",
    "details": [
      "北村是朝鲜时代两班贵族居住的区域，至今保留大量传统韩屋。沿北村路 11 街向上走，可以看到成片的韩屋屋顶与远处的城市天际线。",
      "这里是居民实际居住的社区，请保持安静、不要大声喧哗或擅自进入民宅。部分路段有参观时间限制，请留意现场公告。"
    ],
    "address": "首尔钟路区桂洞路一带（Gyedong-gil, Jongno-gu）",
    "nearestStation": "地铁 3 号线安国站 2 号出口步行约 10 分钟",
    "transport": "地铁 3 号线安国站 2 号出口步行约 10 分钟",
    "website": "https://english.visitkorea.or.kr/",
    "image": "/images/seoul/bukchon.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "韩屋",
      "老城",
      "拍照"
    ],
    "naverQuery": "북촌한옥마을",
    "kakaoQuery": "북촌한옥마을"
  },
  {
    "id": "seoul-namsan",
    "name": "南山首尔塔",
    "region": "seoul",
    "area": "南山首尔塔",
    "category": "景点",
    "description": "位于南山山顶的地标，可以俯瞰首尔全城。",
    "details": [
      "南山首尔塔建在南山山顶，观景台可以看到首尔市区全景。上山可以乘南山缆车，也可以沿南山步道步行上山。",
      "塔下的爱情锁墙是很多人拍照的地方。天气好的傍晚可以看到日落与夜景的过渡。"
    ],
    "address": "首尔龙山区南山公园路 105（105 Namsangongwon-gil, Yongsan-gu）",
    "nearestStation": "地铁 4 号线明洞站 3 号出口",
    "transport": "步行至南山缆车站约 10 分钟",
    "image": "/images/seoul/namsan.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "观景台",
      "缆车",
      "夜景"
    ],
    "naverQuery": "N서울타워",
    "kakaoQuery": "N서울타워"
  },
  {
    "id": "seoul-hangang",
    "name": "汉江公园",
    "region": "seoul",
    "area": "汉江公园",
    "category": "景点",
    "description": "沿汉江分布的多个市民公园，适合野餐、骑行和看夜景。",
    "details": [
      "汉江公园不是一个公园，而是沿江的十多个公园，常见的有汝矣岛汉江公园、盘浦汉江公园、蚕室汉江公园等。",
      "盘浦大桥月光彩虹喷泉在特定季节有夜间喷泉表演，是否演出与时间请查首尔市官方公告。租自行车或外卖炸鸡在江边野餐是当地很常见的玩法。"
    ],
    "address": "首尔各区汉江沿岸（如汝矣岛、盘浦、蚕室一带）",
    "nearestStation": "各地铁站不同",
    "transport": "汝矣岛汉江公园可乘 5 号线汝矣渡口站",
    "image": "/images/seoul/hangang.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "野餐",
      "骑行",
      "夜景"
    ],
    "naverQuery": "한강공원",
    "kakaoQuery": "한강공원"
  },
  {
    "id": "seoul-dongdaemun",
    "name": "东大门",
    "region": "seoul",
    "area": "东大门",
    "category": "购物",
    "description": "服装批发与设计广场集中的购物区，夜间也很热闹。",
    "details": [
      "东大门是韩国服装批发与零售的重要区域，DDP（东大门设计广场）由扎哈·哈迪德设计，本身就是一栋值得看的建筑，经常举办展览。",
      "批发市场多数在深夜到凌晨营业，零售商场则白天也开。买批发价商品通常需要批量，零售请到 DDP 周边的商场。"
    ],
    "address": "首尔中区乙支路 281 一带（Eulji-ro, Jung-gu）",
    "nearestStation": "地铁 2、4、5 号线东大门历史文化公园站",
    "transport": "地铁 2、4、5 号线东大门历史文化公园站",
    "image": "/images/seoul/dongdaemun.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "批发市场",
      "DDP",
      "深夜营业"
    ],
    "naverQuery": "동대문디자인플라자",
    "kakaoQuery": "동대문디자인플라자"
  },
  {
    "id": "seoul-itaewon",
    "name": "梨泰院",
    "region": "seoul",
    "area": "梨泰院",
    "category": "美食",
    "description": "国际化街区，外国餐厅、酒吧与独立小店集中。",
    "details": [
      "梨泰院因靠近美军基地而形成国际化氛围，街区里有各国料理、酒吧与买手店。汉南洞一带也有不少设计感强的咖啡厅与餐厅。",
      "这一带坡道较多，步行时注意脚下。夜间酒吧区人流密集，注意保管随身物品。"
    ],
    "address": "首尔龙山区梨泰院路一带（Itaewon-ro, Yongsan-gu）",
    "nearestStation": "地铁 6 号线梨泰院站",
    "transport": "地铁 6 号线梨泰院站",
    "image": "/images/seoul/itaewon.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（梨泰院古董街实拍）",
    "tags": [
      "国际料理",
      "酒吧",
      "买手店"
    ],
    "naverQuery": "이태원역",
    "kakaoQuery": "이태원역"
  },
  {
    "id": "seoul-ikseondong",
    "name": "益善洞",
    "region": "seoul",
    "area": "益善洞",
    "category": "咖啡厅",
    "description": "由韩屋改造的小巷街区，聚集咖啡厅与特色餐厅。",
    "details": [
      "益善洞是首尔少见的韩屋胡同群，窄巷两侧的韩屋被改造成咖啡厅、餐厅和杂货店，保留了低矮的屋檐与庭院。",
      "巷子很窄，节假日人流密集，建议避开中午到下午的高峰时段。"
    ],
    "address": "首尔钟路区益善洞（Ikseon-dong, Jongno-gu）",
    "nearestStation": "地铁 1、3、5 号线钟路三街站 4 号出口",
    "transport": "地铁 1、3、5 号线钟路三街站 4 号出口",
    "image": "/images/seoul/ikseondong.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "韩屋",
      "咖啡",
      "小巷"
    ],
    "naverQuery": "익선동 한옥거리",
    "kakaoQuery": "익선동 한옥거리"
  },
  {
    "id": "seoul-yeonnam",
    "name": "延南洞",
    "region": "seoul",
    "area": "延南洞",
    "category": "咖啡厅",
    "description": "弘大附近的安静街区，咖啡厅、书店与小型选品店集中。",
    "details": [
      "延南洞紧邻弘大，但比弘大安静很多。京义线林荫路（Gyeongui Line Forest Park）贯穿街区，两侧是咖啡厅和小店。",
      "适合把住宿订在附近，白天逛店、傍晚在林荫路散步。"
    ],
    "address": "首尔麻浦区延南洞（Yeonnam-dong, Mapo-gu）",
    "nearestStation": "地铁 2 号线、机场铁路、京义中央线弘大入口站 3 号出口",
    "transport": "地铁 2 号线、机场铁路、京义中央线弘大入口站 3 号出口",
    "image": "/images/seoul/yeonnam.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "咖啡",
      "书店",
      "林荫路"
    ],
    "naverQuery": "연남동",
    "kakaoQuery": "연남동"
  },
  {
    "id": "seoul-jamsil",
    "name": "蚕室",
    "region": "seoul",
    "area": "蚕室",
    "category": "景点",
    "description": "乐天世界塔与石村湖所在区域，也是首尔重要的演出与体育场馆区。",
    "details": [
      "蚕室有乐天世界塔（Lotte World Tower）与乐天世界主题乐园，石村湖在春天是首尔看樱花的地点之一。",
      "蚕室综合运动场一带集中了 KSPO DOME、蚕室室内体育馆、奥林匹克大厅等演出与体育场馆，看演出时住宿可以考虑这一区。"
    ],
    "address": "首尔松坡区奥林匹克路一带（Olympic-ro, Songpa-gu）",
    "nearestStation": "地铁 2、8 号线蚕室站",
    "transport": "地铁 2、8 号线蚕室站",
    "image": "/images/seoul/jamsil.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "乐天世界塔",
      "石村湖",
      "演出场馆"
    ],
    "naverQuery": "잠실역",
    "kakaoQuery": "잠실역"
  },
  {
    "id": "seoul-yeouido",
    "name": "汝矣岛",
    "region": "seoul",
    "area": "汝矣岛",
    "category": "景点",
    "description": "汉江上的金融区与公园，春天有樱花，也是看夜景的好地方。",
    "details": [
      "汝矣岛是首尔的金融中心，同时也拥有汝矣岛汉江公园与汝矣岛公园。春天的樱花隧道是首尔赏樱的热门地点。",
      "The Hyundai Seoul 百货与 IFC Mall 也在这一带，购物与散步可以一起安排。"
    ],
    "address": "首尔永登浦区汝矣岛一带（Yeouido, Yeongdeungpo-gu）",
    "nearestStation": "地铁 5 号线汝矣渡口站",
    "transport": "或 9 号线汝矣岛站",
    "image": "/images/seoul/yeouido.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（汝矣岛象贤碑与商街实拍）",
    "tags": [
      "樱花",
      "汉江",
      "百货"
    ],
    "naverQuery": "여의도한강공원",
    "kakaoQuery": "여의도한강공원"
  },
  {
    "id": "seoul-samcheong",
    "name": "三清洞",
    "region": "seoul",
    "area": "三清洞",
    "category": "咖啡厅",
    "description": "景福宫东侧的文艺街区，画廊、咖啡厅与传统建筑混在一起。",
    "details": [
      "三清洞沿三清路分布，一侧是咖啡厅与画廊，另一侧是通往北村的坡道。街区里保留了不少改造过的传统建筑。",
      "从景福宫出来后步行过来很方便，可以和三清洞、北村安排在同一天。"
    ],
    "address": "首尔钟路区三清路一带（Samcheong-ro, Jongno-gu）",
    "nearestStation": "地铁 3 号线安国站 1 号出口步行约 10 分钟",
    "transport": "地铁 3 号线安国站 1 号出口步行约 10 分钟",
    "image": "/images/seoul/samcheong.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "画廊",
      "咖啡",
      "传统建筑"
    ],
    "naverQuery": "삼청동",
    "kakaoQuery": "삼청동"
  },
  {
    "id": "seoul-sinsa",
    "name": "新沙洞",
    "region": "seoul",
    "area": "新沙洞",
    "category": "购物",
    "description": "林荫道（Garosu-gil）所在的时尚街区，品牌店与咖啡厅沿街分布。",
    "details": [
      "新沙洞林荫道两侧种着银杏树，沿街是服饰品牌、美妆店和咖啡厅，是首尔比较早成名的时尚街区。",
      "街区不长，可以和狎鸥亭、清潭洞安排在同一天，步行或短程打车都方便。"
    ],
    "address": "首尔江南区新沙洞林荫道（Garosu-gil, Gangnam-gu）",
    "nearestStation": "地铁 3 号线新沙站 8 号出口",
    "transport": "地铁 3 号线新沙站 8 号出口",
    "image": "/images/seoul/sinsa.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "林荫道",
      "服饰",
      "咖啡"
    ],
    "naverQuery": "신사동 가로수길",
    "kakaoQuery": "신사동 가로수길"
  },
  {
    "id": "seoul-seochon",
    "name": "西村",
    "region": "seoul",
    "area": "西村",
    "category": "美食",
    "description": "景福宫西侧的安静街区，传统市场与小吃店集中。",
    "details": [
      "西村是景福宫西侧的老街区，通仁市场（Tongin Market）在这一带，可以买市场小吃；街区里也有不少老字号餐厅和小咖啡店。",
      "比北村游客少一些，适合安静地走走。"
    ],
    "address": "首尔钟路区通仁洞、楼下洞一带（Jongno-gu）",
    "nearestStation": "地铁 3 号线景福宫站 2 号出口步行约 10 分钟",
    "transport": "地铁 3 号线景福宫站 2 号出口步行约 10 分钟",
    "image": "/images/seoul/seochon.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "市场",
      "老字号",
      "小吃"
    ],
    "naverQuery": "통인시장",
    "kakaoQuery": "통인시장"
  },
  {
    "id": "seoul-gwangjang-market",
    "name": "广藏市场",
    "region": "seoul",
    "area": "广藏市场",
    "category": "美食",
    "description": "首尔最有代表性的传统市场，绿豆煎饼与生拌牛肉是招牌。",
    "details": [
      "广藏市场建于 1905 年，是韩国最早的常设市场之一。市场里的小吃摊集中在中间通道，绿豆煎饼（빈대떡）、麻药紫菜包饭和生拌牛肉是最常被点到的几样。",
      "市场内多数摊位只收现金或支持简单扫码，建议备一些现金。人多时注意随身物品。"
    ],
    "address": "首尔钟路区昌庆宫路 88（88 Changgyeonggung-ro, Jongno-gu）",
    "nearestStation": "地铁 1 号线钟路五街站 8 号出口",
    "transport": "地铁 1 号线钟路五街站 8 号出口",
    "image": "/images/seoul/gwangjang-market.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "传统市场",
      "小吃",
      "现金"
    ],
    "naverQuery": "광장시장",
    "kakaoQuery": "광장시장"
  },
  {
    "id": "seoul-noryangjin",
    "name": "鹭梁津水产市场",
    "region": "seoul",
    "area": "鹭梁津水产市场",
    "category": "美食",
    "description": "首尔最大的水产市场，可以现买海鲜请楼上餐厅加工。",
    "details": [
      "鹭梁津水产市场一楼是水产摊位，二楼是可以代为加工的餐厅。买好海鲜后拿到餐厅付加工费即可现做。",
      "议价与称重时确认价格单位，避免误会。清晨到上午的货最全。"
    ],
    "address": "首尔铜雀区鹭梁津洞 13-6 一带（Nodeul-ro, Dongjak-gu）",
    "nearestStation": "地铁 1、9 号线鹭梁津站",
    "transport": "地铁 1、9 号线鹭梁津站",
    "image": "/images/seoul/noryangjin.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "海鲜",
      "现买现做"
    ],
    "naverQuery": "노량진수산시장",
    "kakaoQuery": "노량진수산시장"
  },
  {
    "id": "seoul-cafe-onion",
    "name": "圣水洞咖啡街",
    "region": "seoul",
    "area": "圣水洞咖啡街",
    "category": "咖啡厅",
    "description": "以旧厂房改造咖啡厅闻名的街区，适合安排一个下午。",
    "details": [
      "圣水洞的咖啡厅很多由旧工厂、仓库改造，空间大、层高高，是首尔咖啡文化最有代表性的区域之一。",
      "热门店周末需要排队，部分店有入场人数限制。具体营业时间请查各店官方账号。"
    ],
    "address": "首尔城东区练武场街一带（Yeonmujang-gil, Seongdong-gu）",
    "nearestStation": "地铁 2 号线圣水站 3 号出口",
    "transport": "地铁 2 号线圣水站 3 号出口",
    "image": "/images/seoul/cafe-onion.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "咖啡",
      "厂房改造",
      "排队"
    ],
    "naverQuery": "성수동 카페",
    "kakaoQuery": "성수동 카페"
  },
  {
    "id": "seoul-stay-myeongdong",
    "name": "明洞 · 乙支路一带住宿区",
    "region": "seoul",
    "area": "明洞 · 乙支路一带住宿区",
    "category": "住宿",
    "description": "交通最方便的区域，第一次去首尔推荐住这里。",
    "details": [
      "明洞与乙支路一带地铁线路密集（2、4 号线），去景福宫、弘大、江南都方便，机场大巴站点也多。",
      "酒店与民宿选择多，价格区间跨度大。缺点是晚上人多嘈杂，房间偏小。"
    ],
    "address": "首尔中区明洞、乙支路一带（Jung-gu）",
    "nearestStation": "地铁 2 号线乙支路入口站、4 号线明洞站",
    "transport": "地铁 2 号线乙支路入口站、4 号线明洞站",
    "image": "/images/seoul/stay-myeongdong.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（明洞街霓虹招牌实拍）",
    "tags": [
      "交通便利",
      "首次出行"
    ],
    "naverQuery": "명동 호텔",
    "kakaoQuery": "명동 호텔"
  },
  {
    "id": "seoul-stay-hongdae",
    "name": "弘大 · 延南洞住宿区",
    "region": "seoul",
    "area": "弘大 · 延南洞住宿区",
    "category": "住宿",
    "description": "年轻氛围浓、性价比高的住宿区，机场铁路直达仁川机场。",
    "details": [
      "弘大入口站是机场铁路（AREX）普通列车停靠站，从仁川机场可以直接坐到这里，不用换乘。",
      "周边餐厅、咖啡厅和小店密集，夜生活丰富。适合年轻旅行者与预算有限的行程。"
    ],
    "address": "首尔麻浦区弘大、延南洞一带（Mapo-gu）",
    "nearestStation": "机场铁路、地铁 2 号线弘大入口站",
    "transport": "机场铁路、地铁 2 号线弘大入口站",
    "image": "/images/seoul/stay-hongdae.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（弘大入口人脸面具装置实拍）",
    "tags": [
      "机场铁路直达",
      "性价比",
      "夜生活"
    ],
    "naverQuery": "홍대 호텔",
    "kakaoQuery": "홍대 호텔"
  },
  {
    "id": "seoul-hanbok",
    "name": "韩服体验",
    "region": "seoul",
    "area": "韩服体验",
    "category": "体验活动",
    "description": "在景福宫、北村一带租韩服，穿韩服进宫殿享有入场优惠。",
    "details": [
      "景福宫、北村、三清洞周边有大量韩服租赁店，按小时或按天计费，多数包含简单发型整理。",
      "穿韩服入场韩国主要宫殿可享免费或折扣，具体政策以官方公告为准。租赁前确认归还时间与损坏赔偿条款。"
    ],
    "address": "首尔钟路区景福宫、安国站周边",
    "nearestStation": "地铁 3 号线景福宫站、安国站周边店铺集中",
    "transport": "地铁 3 号线景福宫站、安国站周边店铺集中",
    "image": "/images/seoul/hanbok.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "韩服",
      "宫殿",
      "拍照"
    ],
    "naverQuery": "경복궁 한복대여",
    "kakaoQuery": "경복궁 한복대여"
  },
  {
    "id": "seoul-jjimjilbang",
    "name": "汗蒸幕",
    "region": "seoul",
    "area": "汗蒸幕",
    "category": "体验活动",
    "description": "韩式桑拿与休息空间，可以体验当地人的日常放松方式。",
    "details": [
      "汗蒸幕是韩国常见的公共桑拿设施，通常分男女洗浴区与公共休息区，休息区有不同温度的汗蒸房。",
      "入场费一般不高，部分 24 小时营业。贵重物品请寄存，注意各店对纹身、儿童入场的规定不同。"
    ],
    "address": "首尔各区均有分布，明洞、东大门一带较集中",
    "nearestStation": "视具体店铺位置而定",
    "transport": "视具体店铺位置而定",
    "image": "/images/seoul/jjimjilbang.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（首尔南山一带夜景实拍）",
    "photoNote": "说明：VisitKorea 官方图库中缺少可确证的汗蒸房内部实拍，此处配图为首尔城市夜景，仅作氛围参考，并非汗蒸场所的实景照片。各家汗蒸幕的具体环境请以到店实况为准。",
    "tags": [
      "桑拿",
      "当地体验"
    ],
    "naverQuery": "찜질방 서울",
    "kakaoQuery": "찜질방 서울"
  },
  {
    "id": "busan-haeundae",
    "name": "海云台",
    "region": "busan",
    "area": "海云台",
    "category": "景点",
    "description": "釜山最有名的海滩，夏季是韩国最热门的海水浴场之一。",
    "details": [
      "海云台海水浴场沙滩宽阔，沿岸是酒店与餐厅。海边有海云台海水浴场、冬柏岛与 The Bay 101 一带，夜景也不错。",
      "附近有海云台蓝线公园（Blue Line Park）海岸列车与天空胶囊列车，沿着海岸线运行，需要提前预约热门时段。"
    ],
    "address": "釜山海云台区海云台海边路一带（Haeundae-gu）",
    "nearestStation": "釜山地铁 2 号线海云台站",
    "transport": "步行约 10 分钟到海滩",
    "image": "/images/busan/haeundae.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "海滩",
      "海岸列车",
      "夜景"
    ],
    "naverQuery": "해운대해수욕장",
    "kakaoQuery": "해운대해수욕장"
  },
  {
    "id": "busan-gwangalli",
    "name": "广安里",
    "region": "busan",
    "area": "广安里",
    "category": "景点",
    "description": "正对广安大桥的海滩，是看夜景和吃海鲜的好地方。",
    "details": [
      "广安里海水浴场正对广安大桥，夜间大桥亮灯后是釜山最经典的夜景之一。海滩边一排咖啡厅与酒吧。",
      "每年秋季这里会举办釜山烟花节（Busan Fireworks Festival），具体日期与管制信息请查官方公告。"
    ],
    "address": "釜山水营区广安海边路一带（Suyeong-gu）",
    "nearestStation": "釜山地铁 2 号线广安站",
    "transport": "或金莲山站步行 10 分钟",
    "image": "/images/busan/gwangalli.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "夜景",
      "广安大桥",
      "烟花节"
    ],
    "naverQuery": "광안리해수욕장",
    "kakaoQuery": "광안리해수욕장"
  },
  {
    "id": "busan-nampo",
    "name": "南浦洞",
    "region": "busan",
    "area": "南浦洞",
    "category": "购物",
    "description": "釜山最热闹的购物与美食街区，BIFF 广场与札嘎其市场都在附近。",
    "details": [
      "南浦洞一带集中了光复路时尚街、国际市场、富平罐头市场与 BIFF 广场，是釜山购物和小吃最密集的区域。",
      "从南浦洞可以步行到札嘎其市场与龙头山公园，也能坐公交去甘川文化村。"
    ],
    "address": "釜山中区南浦洞一带（Jung-gu）",
    "nearestStation": "釜山地铁 1 号线南浦站",
    "transport": "釜山地铁 1 号线南浦站",
    "image": "/images/busan/nampo.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "购物",
      "小吃",
      "光复路"
    ],
    "naverQuery": "남포동",
    "kakaoQuery": "남포동"
  },
  {
    "id": "busan-seomyeon",
    "name": "西面",
    "region": "busan",
    "area": "西面",
    "category": "购物",
    "description": "釜山交通与商业的中心，地下商街与百货集中。",
    "details": [
      "西面是釜山地铁 1、2 号线的换乘站，也是釜山最热闹的商业区，地下商街、百货与餐厅密集。",
      "住宿订在西面交通最方便，去海云台、南浦洞、釜山站都可以直达或短程换乘。"
    ],
    "address": "釜山釜山镇区西面一带（Busanjin-gu）",
    "nearestStation": "釜山地铁 1、2 号线西面站",
    "transport": "釜山地铁 1、2 号线西面站",
    "image": "/images/busan/seomyeon.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（海云堤海水疗区缆车与海岸实拍）",
    "tags": [
      "换乘枢纽",
      "地下商街",
      "住宿区"
    ],
    "naverQuery": "서면역",
    "kakaoQuery": "서면역"
  },
  {
    "id": "busan-gamcheon",
    "name": "甘川文化村",
    "region": "busan",
    "area": "甘川文化村",
    "category": "景点",
    "description": "山坡上的彩色房屋群，被称为釜山的马丘比丘。",
    "details": [
      "甘川文化村是 1950 年代战争难民在山坡上建起的聚落，后来通过艺术项目改造成彩色房屋与壁画村。",
      "村内有居民实际居住，参观时请保持安静。入口处可以买地图盖章，坡道较多，建议穿好走的鞋。"
    ],
    "address": "釜山沙下区甘内二路 203（203 Gamnae 2-ro, Saha-gu）",
    "nearestStation": "釜山地铁 1 号线土城站 6 号出口",
    "transport": "换乘小区巴士沙下 1-1、1-2 路",
    "website": "https://www.visitbusan.net/",
    "image": "/images/busan/gamcheon.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "彩色房屋",
      "壁画",
      "坡道"
    ],
    "naverQuery": "감천문화마을",
    "kakaoQuery": "감천문화마을"
  },
  {
    "id": "busan-songdo",
    "name": "松岛",
    "region": "busan",
    "area": "松岛",
    "category": "景点",
    "description": "有海上缆车与海水浴场的海滨区域。",
    "details": [
      "松岛海水浴场是釜山最早的海水浴场，松岛海上缆车（Songdo Marine Cable Car）横跨海面，可以俯瞰海岸。",
      "松岛天空步道（Songdo Skywalk）沿崖壁修建，可以走到海面上方。"
    ],
    "address": "釜山西区松岛海边路一带（Seo-gu）",
    "nearestStation": "釜山地铁 1 号线南浦站换乘公交",
    "transport": "或打车约 15 分钟",
    "image": "/images/busan/songdo.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "海上缆车",
      "天空步道",
      "海滩"
    ],
    "naverQuery": "송도해수욕장",
    "kakaoQuery": "송도해수욕장"
  },
  {
    "id": "busan-huinyeoul",
    "name": "白浅文化村",
    "region": "busan",
    "area": "白浅文化村",
    "category": "景点",
    "description": "建在崖壁上的白色房屋群，可以沿着海岸步道看海。",
    "details": [
      "白浅文化村位于影岛，房屋沿崖壁而建，巷子窄而陡，尽头是开阔的海景。",
      "村内有居民居住，部分路段有安静参观的提示牌。从南浦洞坐公交过来约 20 分钟。"
    ],
    "address": "釜山影岛区白浅路一带（Yeongdo-gu）",
    "nearestStation": "釜山地铁 1 号线南浦站换乘公交至白浅文化村",
    "transport": "釜山地铁 1 号线南浦站换乘公交至白浅文化村",
    "image": "/images/busan/huinyeoul.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "崖壁房屋",
      "海景",
      "步道"
    ],
    "naverQuery": "흰여울문화마을",
    "kakaoQuery": "흰여울문화마을"
  },
  {
    "id": "busan-jagalchi",
    "name": "札嘎其市场",
    "region": "busan",
    "area": "札嘎其市场",
    "category": "美食",
    "description": "韩国最大的水产市场，可以现买海鲜请楼上餐厅加工。",
    "details": [
      "札嘎其市场是釜山代表性的水产市场，一楼是摊位，二楼以上是可以代为加工的餐厅区。",
      "市场里的阿姨们很热情，议价与称重时确认价格单位。周边还有干鱼市场可以逛。"
    ],
    "address": "釜山中区札嘎其海岸路 52（52 Jagalchi-ro, Jung-gu）",
    "nearestStation": "釜山地铁 1 号线札嘎其站 10 号出口",
    "transport": "釜山地铁 1 号线札嘎其站 10 号出口",
    "image": "/images/busan/jagalchi.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "海鲜",
      "市场",
      "现买现做"
    ],
    "naverQuery": "자갈치시장",
    "kakaoQuery": "자갈치시장"
  },
  {
    "id": "busan-biff",
    "name": "BIFF 广场",
    "region": "busan",
    "area": "BIFF 广场",
    "category": "美食",
    "description": "釜山国际电影节的发源地，也是街头小吃的集中地。",
    "details": [
      "BIFF 广场是釜山国际电影节（Busan International Film Festival）的起源地，地面留有导演与演员的手印。",
      "广场周边聚集了大量街头小吃摊，鱼饼、糖饼（씨앗호떡）是这里的招牌。"
    ],
    "address": "釜山中区 BIFF 广场路一带（Jung-gu）",
    "nearestStation": "釜山地铁 1 号线南浦站、札嘎其站之间步行可达",
    "transport": "釜山地铁 1 号线南浦站、札嘎其站之间步行可达",
    "image": "/images/busan/biff.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "街头小吃",
      "电影节",
      "手印"
    ],
    "naverQuery": "BIFF광장",
    "kakaoQuery": "BIFF광장"
  },
  {
    "id": "busan-yonggungsa",
    "name": "海东龙宫寺",
    "region": "busan",
    "area": "海东龙宫寺",
    "category": "景点",
    "description": "建在海边崖壁上的寺庙，是釜山少见的临海寺院。",
    "details": [
      "海东龙宫寺位于釜山东海岸，寺庙建筑沿崖壁与海边分布，可以听到海浪声，是韩国少见的临海寺庙。",
      "寺院免费开放，清晨与傍晚人比较少。从海云台或机张方向坐公交可达。"
    ],
    "address": "釜山机张郡机张邑龙宫街 86（Gijang-gun）",
    "nearestStation": "海云台站换乘公交约 30 分钟",
    "transport": "或打车",
    "image": "/images/busan/yonggungsa.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "寺庙",
      "临海",
      "免费"
    ],
    "naverQuery": "해동용궁사",
    "kakaoQuery": "해동용궁사"
  },
  {
    "id": "busan-cheongsapo",
    "name": "青沙浦",
    "region": "busan",
    "area": "青沙浦",
    "category": "咖啡厅",
    "description": "海云台以东的小渔港，灯塔、铁轨与海景咖啡厅集中。",
    "details": [
      "青沙浦是海边的小渔港，有红白两座灯塔与沿着海岸的步道。海边一排咖啡厅可以直接看海。",
      "海云台蓝线公园的海岸列车站也在这一带，可以坐列车从尾浦到青沙浦。"
    ],
    "address": "釜山海云台区青沙浦路一带（Haeundae-gu）",
    "nearestStation": "海云台站换乘公交",
    "transport": "或乘海云台蓝线公园海岸列车至青沙浦站",
    "image": "/images/busan/cheongsapo.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "海景咖啡",
      "灯塔",
      "海岸列车"
    ],
    "naverQuery": "청사포",
    "kakaoQuery": "청사포"
  },
  {
    "id": "busan-gijang",
    "name": "机张",
    "region": "busan",
    "area": "机张",
    "category": "美食",
    "description": "釜山东侧的海鲜与海藻产地，有大型水产市场。",
    "details": [
      "机张以海带、海藻养殖与海鲜闻名，机张市场可以吃到新鲜的海藻与生鱼片。",
      "周边有乐天世界冒险乐园釜山（Lotte World Adventure Busan）与海东龙宫寺，可以安排在同一天。"
    ],
    "address": "釜山机张郡机张邑一带（Gijang-gun）",
    "nearestStation": "东海南部线机张站",
    "transport": "或海云台换乘公交",
    "image": "/images/busan/gijang.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea",
    "tags": [
      "海鲜",
      "海藻",
      "市场"
    ],
    "naverQuery": "기장시장",
    "kakaoQuery": "기장시장"
  }
];

export const IMPORTED_TRANSPORT: TransportItem[] = [
  {
    "id": "icn",
    "group": "airport",
    "name": "仁川国际机场",
    "nameEn": "Incheon International Airport (ICN)",
    "description": "韩国最大的国际机场，服务首尔首都圈。多数国际航班从这里起降，分为第一航站楼（T1）与第二航站楼（T2），出发前先确认航站楼。",
    "area": "首尔 / 首都圈 / 全国",
    "notes": [
      "T1 与 T2 之间有免费循环巴士，转机或走错航站楼可以搭乘",
      "从机场到首尔市区主要靠机场铁路 AREX、机场大巴、出租车",
      "入境后可在机场办理 T-money 卡或购买 WOWPASS"
    ],
    "official": "https://www.airport.kr/",
    "officialLabel": "仁川国际机场官网",
    "extraLinks": [],
    "image": "/images/transport/icn-terminal2.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（仁川国际机场第二航站楼内景实拍）",
    "isAirportBus": false
  },
  {
    "id": "gmp",
    "group": "airport",
    "name": "金浦国际机场",
    "nameEn": "Gimpo International Airport (GMP)",
    "description": "位于首尔市区西侧，主要服务韩国国内航线与部分近距离国际航线（如日本、中国部分城市）。离市中心比仁川机场近很多。",
    "area": "首尔西部",
    "notes": [
      "可乘地铁 5 号线、9 号线、机场铁路以及金浦机场巴士进城",
      "注意与仁川机场区分，两个机场之间可乘机场铁路 AREX 互通"
    ],
    "official": "https://www.airport.co.kr/gimpo/",
    "officialLabel": "金浦国际机场官网",
    "extraLinks": [],
    "image": "/images/transport/gmp-hangang.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（仁川港口国际客运码头实拍）",
    "isAirportBus": false
  },
  {
    "id": "pus",
    "group": "airport",
    "name": "金海国际机场",
    "nameEn": "Gimhae International Airport (PUS)",
    "description": "釜山的主要机场，服务釜山与庆尚南道一带，也有国际航线。",
    "area": "釜山 / 庆尚南道",
    "notes": [
      "可乘釜山金海轻轨换乘地铁 2 号线进城",
      "也有机场巴士与出租车前往海云台、西面等区域",
      "从金海机场到釜山站可乘轻轨换乘地铁或巴士"
    ],
    "official": "https://www.airport.co.kr/gimhae/",
    "officialLabel": "金海国际机场官网",
    "extraLinks": [],
    "image": "/images/transport/pus-xsky.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（釜山 X the SKY 观景台实拍）",
    "isAirportBus": false
  },
  {
    "id": "arex",
    "group": "airportTransfer",
    "name": "机场铁路 AREX",
    "nameEn": "Airport Railroad Express",
    "description": "连接仁川国际机场与首尔站的机场铁路，分为直达列车（Express）与普通列车（All-stop）两种。普通列车沿途停靠金浦机场、弘大入口等站。",
    "area": "仁川机场 ↔ 首尔市区",
    "notes": [
      "直达列车从仁川机场到首尔站不停靠中途站",
      "普通列车停靠站多，可直达弘大入口、金浦机场等地",
      "票价与班次请在 AREX 官网查询，不同车种价格不同",
      "首尔站可换乘地铁 1、4 号线、KTX 与机场大巴"
    ],
    "official": "https://www.arex.or.kr/",
    "officialLabel": "AREX 官网",
    "extraLinks": [],
    "image": "/images/transport/arex-station.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（首尔站周边街景实拍）",
    "isAirportBus": false
  },
  {
    "id": "airport-bus",
    "group": "airportTransfer",
    "name": "机场大巴",
    "nameEn": "Airport Limousine Bus",
    "description": "从仁川机场、金浦机场直接前往首尔市区各大酒店与区域的机场大巴，按线路编号区分，可省去换乘地铁搬行李的麻烦。",
    "area": "仁川 / 金浦机场 ↔ 首尔市各区",
    "notes": [
      "线路会因季节和运营情况调整，务必在机场巴士官网确认当前线路",
      "上车地点在机场到达层的巴士站台，按线路编号排队",
      "部分线路支持提前在线购票，部分可现场刷卡或用 T-money 支付",
      "夜间到达时注意末班车时间，必要时改用出租车或 AREX"
    ],
    "official": "https://www.airport.kr/",
    "officialLabel": "机场巴士线路查询（仁川机场官网）",
    "extraLinks": [
      {
        "label": "金浦机场巴士",
        "url": "https://www.airport.co.kr/gimpo/"
      }
    ],
    "image": "/images/transport/airport-bus-incheon.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（仁川日本街实拍）",
    "isAirportBus": true
  },
  {
    "id": "taxi",
    "group": "airportTransfer",
    "name": "出租车",
    "nameEn": "Taxi",
    "description": "机场到达层外有出租车候车区。首尔出租车分为普通、模范（黑色）与大型出租车，价格不同；深夜有夜间加价。",
    "area": "全国机场",
    "notes": [
      "请在指定候车区排队上车，不要跟随拉客人员",
      "夜间（一般为 22:00 后）可能加收夜间费用，具体以计价器为准",
      "长途或跨市建议提前确认是否接受，或改用机场大巴",
      "可用 Kakao T 叫车（需韩国手机号或部分支持境外号码）"
    ],
    "official": "https://www.airport.kr/",
    "officialLabel": "机场交通信息",
    "extraLinks": [],
    "image": "/images/transport/taxi-hangang.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（首尔清溪川实拍）",
    "isAirportBus": false
  },
  {
    "id": "seoul-metro",
    "group": "city",
    "name": "首尔地铁",
    "nameEn": "Seoul Metro",
    "description": "首尔都市圈地铁网络密集，覆盖首尔市区与京畿道、仁川。主要运营商为首尔交通公社，另有多个私营与广域线路。",
    "area": "首尔 / 京畿道 / 仁川",
    "notes": [
      "可用 T-money 卡或单次交通卡乘车，换乘有优惠",
      "站内有多语言标识，主要站点有中文站名",
      "深夜末班车时间各线不同，出行前查线路图",
      "部分线路（如新盆唐线）计价方式与其他线路略有差异"
    ],
    "official": "https://www.seoulmetro.co.kr/",
    "officialLabel": "首尔交通公社官网",
    "extraLinks": [],
    "image": "/images/transport/seoul-metro-gwanghwamun.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（首尔光化门实拍）",
    "isAirportBus": false
  },
  {
    "id": "busan-metro",
    "group": "city",
    "name": "釜山地铁",
    "nameEn": "Busan Metro",
    "description": "釜山地铁由 1、2、3、4 号线以及釜山-金海轻轨组成，覆盖主要景点与商业区。",
    "area": "釜山 / 金海",
    "notes": [
      "1 号线连接釜山站、南浦洞、西面、海云台方向需换乘 2 号线",
      "可用 T-money 与本地交通卡",
      "金海轻轨与地铁换乘需出站或按指示换乘，注意计费规则"
    ],
    "official": "https://www.humetro.busan.kr/",
    "officialLabel": "釜山交通公社官网",
    "extraLinks": [],
    "image": "/images/transport/busan-metro-jungang.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（釜山中央市场实拍）",
    "isAirportBus": false
  },
  {
    "id": "city-bus",
    "group": "city",
    "name": "城市公交",
    "nameEn": "City Bus",
    "description": "首尔与釜山都有密集的公交网络。首尔公交按颜色区分干线（蓝）、支线（绿）、广域（红）与循环（黄）线路。",
    "area": "全国城市",
    "notes": [
      "上下车都要刷卡，下车不刷卡可能按最长距离计费",
      "Naver Map / KakaoMap 可查实时到站与换乘路线"
    ],
    "official": "https://map.naver.com/",
    "officialLabel": "Naver Map 公交查询",
    "extraLinks": [],
    "image": "/images/transport/city-bus-hangang.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（首尔清溪川实拍）",
    "isAirportBus": false
  },
  {
    "id": "ktx",
    "group": "rail",
    "name": "KTX",
    "nameEn": "Korea Train eXpress",
    "description": "韩国高速铁路，由 KORAIL 运营，连接首尔、釜山、江陵、木浦等主要城市。首尔到釜山最快约 2.5 小时。",
    "area": "全国主要城市",
    "notes": [
      "车票可在 KORAIL 官网或车站购买，外国游客可选 KORAIL Pass",
      "热门时段（周末、节假日）建议提前订票",
      "首尔主要出发站为首尔站与龙山站，注意区分"
    ],
    "official": "https://www.letskorail.com/",
    "officialLabel": "KORAIL 官网（订票）",
    "extraLinks": [],
    "image": "/images/transport/ktx-changdeokgung.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（首尔昌德宫实拍）",
    "isAirportBus": false
  },
  {
    "id": "srt",
    "group": "rail",
    "name": "SRT",
    "nameEn": "Super Rapid Train",
    "description": "由 SR 运营的高速列车，从水西站出发，主要服务首尔东南部前往釜山、庆州、木浦方向。",
    "area": "首尔水西 ↔ 釜山 / 庆州 / 木浦",
    "notes": [
      "SRT 从水西站出发，不是首尔站，订票时注意出发站",
      "与 KTX 部分线路重合，可根据住宿位置选择",
      "车票在 SRT 官网或 App 购买"
    ],
    "official": "https://etk.srail.kr/",
    "officialLabel": "SRT 官网（订票）",
    "extraLinks": [],
    "image": "/images/transport/srt-deoksugung.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（首尔德寿宫实拍）",
    "isAirportBus": false
  },
  {
    "id": "itx",
    "group": "rail",
    "name": "ITX",
    "nameEn": "Intercity Train eXpress",
    "description": "KORAIL 运营的城际列车，包括 ITX-青春、ITX-新村等，速度介于 KTX 与普通列车之间。",
    "area": "全国线路",
    "notes": [
      "适合不赶时间、想看沿途风景的行程",
      "部分线路为对号入座，部分为自由座，购票时确认",
      "与 KTX 一样可在 KORAIL 官网查询"
    ],
    "official": "https://www.letskorail.com/",
    "officialLabel": "KORAIL 官网",
    "extraLinks": [],
    "image": "/images/transport/itx-station.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（仁川港国际客运码头实拍）",
    "isAirportBus": false
  },
  {
    "id": "normal-train",
    "group": "rail",
    "name": "普通列车",
    "nameEn": "Mugunghwa / Nuriro",
    "description": "KORAIL 的普通列车，包括无穷花号（Mugunghwa）与 Nuriro 等，票价较低但停站更多。",
    "area": "全国线路",
    "notes": [
      "适合短途与小站行程",
      "车程比 KTX 长，赶时间不建议选择",
      "节假日车票同样紧张，建议提前订"
    ],
    "official": "https://www.letskorail.com/",
    "officialLabel": "KORAIL 官网",
    "extraLinks": [],
    "image": "/images/transport/normal-train-railbike.jpg",
    "photoCredit": "",
    "isAirportBus": false
  },
  {
    "id": "express-bus",
    "group": "intercity",
    "name": "高速巴士",
    "nameEn": "Express Bus",
    "description": "连接主要城市的高速巴士，首尔主要有首尔高速巴士客运站（江南）与东首尔客运站。",
    "area": "全国主要城市",
    "notes": [
      "从首尔到釜山约 4-5 小时，比 KTX 便宜但时间长",
      "部分线路分为优等（우등）与普通（일반），座椅宽度不同",
      "可在 Kobus 或各客运站官网查询与订票"
    ],
    "official": "https://www.kobus.co.kr/",
    "officialLabel": "Kobus 高速巴士订票",
    "extraLinks": [],
    "image": "/images/transport/express-bus-market.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（釜山富田市场实拍）",
    "isAirportBus": false
  },
  {
    "id": "intercity-bus",
    "group": "intercity",
    "name": "市外巴士",
    "nameEn": "Intercity Bus",
    "description": "连接中小城市与近郊地区的巴士，站点比高速巴士更细。",
    "area": "全国线路",
    "notes": [
      "适合前往没有火车直达的小城市与景点",
      "班次与票价因线路差异大，需按具体线路查询",
      "部分站点只收现金或本地卡"
    ],
    "official": "https://www.kobus.co.kr/",
    "officialLabel": "Kobus 查询",
    "extraLinks": [],
    "image": "/images/transport/intercity-bus-chinatown.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（仁川中国城实拍）",
    "isAirportBus": false
  },
  {
    "id": "tmoney",
    "group": "card",
    "name": "T-money",
    "nameEn": "T-money Card",
    "description": "韩国最通用的交通卡，可用于地铁、公交、部分出租车与便利店小额支付。可在便利店、地铁站购买与充值。",
    "area": "全国通用",
    "notes": [
      "地铁站自助机与便利店（CU、GS25、7-Eleven 等）都可购买与充值",
      "换乘优惠需要在规定时间内完成换乘",
      "卡本身有押金或工本费，退卡规则因购买渠道不同",
      "手机 NFC 版 T-money 需韩国手机号，短期游客建议用实体卡"
    ],
    "official": "https://www.t-money.co.kr/",
    "officialLabel": "T-money 官网",
    "extraLinks": [],
    "image": "/images/transport/tmoney-market.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（首尔光化门市场实拍）",
    "isAirportBus": false
  },
  {
    "id": "wowpass",
    "group": "card",
    "name": "WOWPASS",
    "nameEn": "WOWPASS Card",
    "description": "面向外国游客的一体化卡，兼具换汇、支付与交通卡功能。可在机场与市区自助机办理，用外币现金或银行卡充值。",
    "area": "首尔 / 釜山等主要城市",
    "notes": [
      "可在自助机用多种外币现金充值，也可绑定银行卡",
      "部分自助机支持中文界面",
      "交通功能实际使用 T-money 系统，与 T-money 用法一致",
      "发卡与充值手续费以官网为准"
    ],
    "official": "https://www.wowpass.io/",
    "officialLabel": "WOWPASS 官网",
    "extraLinks": [],
    "image": "/images/transport/wowpass-tower.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（釜山塔实拍）",
    "isAirportBus": false
  },
  {
    "id": "naver-map",
    "group": "map",
    "name": "Naver Map",
    "nameEn": "네이버 지도",
    "description": "韩国使用最广的地图服务，公交、地铁、步行与驾车路线准确度高，支持实时到站与街景。",
    "area": "全国",
    "notes": [
      "在韩国比 Google Maps 更准确，路线规划首选",
      "支持中文界面与中文搜索，但部分地点仍建议用韩文名搜索",
      "可收藏地点并同步到账号"
    ],
    "official": "https://map.naver.com/",
    "officialLabel": "Naver Map",
    "extraLinks": [],
    "image": "/images/transport/naver-map-cruise.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（釜山松岛海上缆车实拍）",
    "isAirportBus": false
  },
  {
    "id": "kakao-map",
    "group": "map",
    "name": "KakaoMap",
    "nameEn": "카카오맵",
    "description": "韩国另一款主流地图，与 Kakao T 叫车服务联动，查路线、看店铺信息都很方便。",
    "area": "全国",
    "notes": [
      "与 Kakao T 打车 App 打通，可直接从地图叫车",
      "店铺信息与营业时间更新较及时",
      "同样建议用韩文关键词搜索更精确"
    ],
    "official": "https://map.kakao.com/",
    "officialLabel": "KakaoMap",
    "extraLinks": [],
    "image": "/images/transport/kakao-map-gamcheon.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（釜山甘川文化村实拍）",
    "isAirportBus": false
  }
];

export const IMPORTED_VENUES: Venue[] = [
  {
    "id": "kspo-dome",
    "name": "KSPO DOME",
    "nameKo": "올림픽체조경기장",
    "type": "演唱会场馆",
    "region": "seoul",
    "area": "首尔",
    "intro": "原名体操竞技场，是首尔大型演唱会最常用的场馆之一 场馆内禁止携带外食与专业摄影设备，具体以主办方公告为准 散场后奥林匹克公园站会分流限流，注意跟随现场指示",
    "address": "首尔松坡区奥林匹克路 424（奥林匹克公园内）",
    "station": "地铁 5 号线奥林匹克公园站 3 号出口",
    "website": "https://www.ksponco.or.kr/olympicpark/",
    "note": "从奥林匹克公园站步行约 10 分钟。演出结束后人流集中，地铁会延长运营但排队时间较长，建议预留时间或提前叫车。 原名体操竞技场，是首尔大型演唱会最常用的场馆之一 场馆内禁止携带外食与专业摄影设备，具体以主办方公告为准 散场后奥林匹克公园站会分流限流，注意跟随现场指示",
    "image": "/images/venues/kspo-dome.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（KSPO DOME 奥林匹克体操竞技场实拍）",
    "mapQuery": "KSPO DOME 올림픽체조경기장",
    "capacity": "约 1.5 万座（演出配置不同）"
  },
  {
    "id": "gocheok-sky-dome",
    "name": "Gocheok Sky Dome",
    "nameKo": "고척스카이돔",
    "type": "演唱会场馆",
    "region": "seoul",
    "area": "首尔",
    "intro": "韩国第一座巨蛋型室内球场，也常用于大型演唱会 室内场馆不受天气影响，冬季演出较多 看台视野差异较大，购票前建议查看座位图",
    "address": "首尔九老区京仁路 430（高尺洞）",
    "station": "地铁 1 号线、京仁线九一站 2 号出口",
    "website": "https://www.sisul.or.kr/open_content/skydome/",
    "note": "从九一站步行约 5 分钟。散场时九一站人流大，可考虑步行至附近站换乘。 韩国第一座巨蛋型室内球场，也常用于大型演唱会 室内场馆不受天气影响，冬季演出较多 看台视野差异较大，购票前建议查看座位图",
    "image": "/images/venues/gocheok-sky-dome.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（高尺 Sky Dome 实拍）",
    "mapQuery": "고척스카이돔",
    "capacity": "约 1.6 万座（棒球场配置）"
  },
  {
    "id": "jamsil-indoor",
    "name": "Jamsil Indoor Stadium",
    "nameKo": "잠실실내체육관",
    "type": "演唱会场馆",
    "region": "seoul",
    "area": "首尔",
    "intro": "位于蚕室综合运动场区内，与蚕室主体育场、学生体育馆相邻，注意区分场馆 中型演出常用，视线较近 散场后建议步行至蚕室站或石村站分流",
    "address": "首尔松坡区奥林匹克路 25（蚕室综合运动场区内）",
    "station": "地铁 2、8 号线蚕室站 6、7 号出口",
    "website": "https://stadium.seoul.go.kr/",
    "note": "从蚕室站步行约 10 分钟进入蚕室综合运动场区。周边有乐天世界与百货，演出前后人流大。 位于蚕室综合运动场区内，与蚕室主体育场、学生体育馆相邻，注意区分场馆 中型演出常用，视线较近 散场后建议步行至蚕室站或石村站分流",
    "image": "/images/venues/jamsil-indoor.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（首尔综合运动场实拍）",
    "mapQuery": "잠실실내체육관",
    "capacity": "约 1.1 万座"
  },
  {
    "id": "olympic-hall",
    "name": "Olympic Hall",
    "nameKo": "올림픽홀",
    "type": "演唱会场馆",
    "region": "seoul",
    "area": "首尔",
    "intro": "中型室内场馆，适合粉丝见面会与中小型演唱会 与 KSPO DOME 同属奥林匹克公园，容易走错，确认票面场馆名 座位较近，观演体验好",
    "address": "首尔松坡区奥林匹克路 424（奥林匹克公园内奥林匹克会馆）",
    "station": "地铁 5 号线奥林匹克公园站 3 号出口",
    "website": "https://www.ksponco.or.kr/olympicpark/",
    "note": "同 KSPO DOME，从奥林匹克公园站步行进入园区。 中型室内场馆，适合粉丝见面会与中小型演唱会 与 KSPO DOME 同属奥林匹克公园，容易走错，确认票面场馆名 座位较近，观演体验好",
    "image": "/images/venues/olympic-hall.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（首尔奥林匹克公园实拍）",
    "mapQuery": "올림픽홀",
    "capacity": "约 3000 座"
  },
  {
    "id": "yes24-live-hall",
    "name": "YES24 LIVE HALL",
    "nameKo": "예스24라이브홀",
    "type": "演唱会场馆",
    "region": "seoul",
    "area": "首尔",
    "intro": "以站席为主的中小型演出场馆，适合摇滚、乐队与中小型演唱会 票务多在 YES24 Ticket 发售，注意实名与取票规则 站席区域靠前需要提前到场排队",
    "address": "首尔广津区九川面路 20（建大入口附近）",
    "station": "地铁 2、7 号线建大入口站 5 号出口",
    "website": "https://ticket.yes24.com/",
    "note": "从建大入口站步行约 5 分钟，场馆在 Common Ground 附近。 以站席为主的中小型演出场馆，适合摇滚、乐队与中小型演唱会 票务多在 YES24 Ticket 发售，注意实名与取票规则 站席区域靠前需要提前到场排队",
    "image": "/images/venues/yes24-live-hall.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（世宗文化会馆实拍）",
    "mapQuery": "예스24라이브홀",
    "capacity": "约 2000 人（站席为主）"
  },
  {
    "id": "inspire-arena",
    "name": "INSPIRE ARENA",
    "nameKo": "인스파이어 아레나",
    "type": "演唱会场馆",
    "region": "seoul",
    "area": "仁川",
    "intro": "2023 年启用的新场馆，位于仁川机场旁的度假城内部 演出日通常有加开接驳巴士，务必查官方交通公告 离首尔市区较远，散场后回市区需预留 1 小时以上",
    "address": "仁川中区机场文化路 127（INSPIRE 度假城内）",
    "station": "仁川机场磁悬浮 / 机场铁路转接驳，建议查度假城官方交通指南",
    "website": "https://www.inspirekorea.com/",
    "note": "位于仁川机场附近的 INSPIRE 度假城。从仁川机场有度假城接驳巴士，也可乘机场铁路至机场后换乘。 2023 年启用的新场馆，位于仁川机场旁的度假城内部 演出日通常有加开接驳巴士，务必查官方交通公告 离首尔市区较远，散场后回市区需预留 1 小时以上",
    "image": "/images/venues/inspire-arena.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（仁川 Inspire 娱乐城实拍）",
    "mapQuery": "인스파이어 아레나",
    "capacity": "约 1.5 万座"
  },
  {
    "id": "incheon-munhak",
    "name": "Incheon Munhak Stadium",
    "nameKo": "인천문학경기장",
    "type": "演唱会场馆",
    "region": "seoul",
    "area": "仁川",
    "intro": "大型露天体育场，适合大型巡回演唱会与音乐节 露天场馆受天气影响大，雨天准备雨衣（多数场馆不允许带伞入场） 离首尔市区约 1 小时，散场后建议提前规划回程",
    "address": "仁川弥邹忽区买召忽路 618（文鹤洞）",
    "station": "地铁 1 号线文鹤体育场站",
    "website": "https://www.insiseol.or.kr/",
    "note": "从文鹤体育场站步行约 10 分钟。大型演出散场人流极大，地铁会限流。 大型露天体育场，适合大型巡回演唱会与音乐节 露天场馆受天气影响大，雨天准备雨衣（多数场馆不允许带伞入场） 离首尔市区约 1 小时，散场后建议提前规划回程",
    "image": "/images/venues/incheon-munhak.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（仁川文鹤体育场实拍）",
    "mapQuery": "인천문학경기장",
    "capacity": "约 5 万座（体育场配置）"
  },
  {
    "id": "bexco",
    "name": "BEXCO",
    "nameKo": "벡스코",
    "type": "演唱会场馆",
    "region": "busan",
    "area": "釜山",
    "intro": "釜山主要的会展中心，演唱会与粉丝见面会常在这里举办 不同活动使用不同展厅，确认票面标注的展厅号 周边有新世界百货与电影殿堂，演出前后可以安排",
    "address": "釜山海云台区 APEC 路 55",
    "station": "釜山地铁 2 号线 Centum City 站 1 号出口",
    "website": "https://www.bexco.co.kr/",
    "note": "从 Centum City 站步行约 5 分钟，与新世界百货相连。 釜山主要的会展中心，演唱会与粉丝见面会常在这里举办 不同活动使用不同展厅，确认票面标注的展厅号 周边有新世界百货与电影殿堂，演出前后可以安排",
    "image": "/images/venues/bexco.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（釜山 BEXCO 会展中心实拍）",
    "mapQuery": "벡스코",
    "capacity": "各展厅不同，演出多在第 1、2 展厅"
  },
  {
    "id": "sajik-indoor",
    "name": "Sajik Indoor Gymnasium",
    "nameKo": "사직실내체육관",
    "type": "演唱会场馆",
    "region": "busan",
    "area": "釜山",
    "intro": "釜山主要室内演出场馆，位于社稷体育场区 与社稷棒球场相邻，注意区分场馆入口 散场后社稷站人流集中，可步行至附近站分流",
    "address": "釜山东莱区社稷路 45（社稷体育场区内）",
    "station": "釜山地铁 3 号线社稷站 9 号出口",
    "website": "https://www.giantsclub.com/",
    "note": "从社稷站步行约 10 分钟进入社稷体育场区。 釜山主要室内演出场馆，位于社稷体育场区 与社稷棒球场相邻，注意区分场馆入口 散场后社稷站人流集中，可步行至附近站分流",
    "image": "/images/venues/sajik-indoor.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（釜山社稷棒球场实拍）",
    "mapQuery": "사직실내체육관",
    "capacity": "约 1.4 万座"
  },
  {
    "id": "busan-asiad",
    "name": "Busan Asiad Main Stadium",
    "nameKo": "부산아시아드주경기장",
    "type": "演唱会场馆",
    "region": "busan",
    "area": "釜山",
    "intro": "釜山最大的体育场，大型演唱会与体育赛事的主场地 露天场馆，注意天气与防晒 散场后回海云台或西面方向需要换乘，预留时间",
    "address": "釜山莲堤区亚运会路 344",
    "station": "釜山地铁 3 号线综合运动场站",
    "website": "https://www.busan.go.kr/",
    "note": "从综合运动场站步行约 10 分钟。大型演出散场时地铁会加开与限流。 釜山最大的体育场，大型演唱会与体育赛事的主场地 露天场馆，注意天气与防晒 散场后回海云台或西面方向需要换乘，预留时间",
    "image": "/images/venues/busan-asiad.jpg",
    "photoCredit": "韩国旅游发展局 Visit Korea（釜山亚洲的主体育场实拍）",
    "mapQuery": "부산아시아드주경기장",
    "capacity": "约 5.3 万座"
  },
  {
    "id": "sm",
    "name": "SM Entertainment",
    "nameKo": "에스엠엔터테인먼트",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "韩国代表性综合娱乐公司之一，业务覆盖音乐制作、艺人经纪、演出与影视。以系统化的制作体系与多代偶像团体闻名。",
    "address": "首尔城东区往十里路 83（圣水洞一带办公区）",
    "station": "",
    "website": "https://www.smentertainment.com/",
    "note": "巡演、专辑与周边信息以公司官网及艺人官方社群公告为准。 关联艺人：旗下艺人与组合信息见官网 Artist 页面",
    "photoCredit": "",
    "mapQuery": "SM엔터테인먼트",
    "capacity": ""
  },
  {
    "id": "jyp",
    "name": "JYP Entertainment",
    "nameKo": "제이와이피엔터테인먼트",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "韩国主要娱乐公司之一，以偶像团体培养体系与海外分公司布局著称，业务包含唱片、经纪与演出。",
    "address": "首尔江东区江东大路 205（千户洞一带办公区）",
    "station": "",
    "website": "https://www.jype.com/",
    "note": "官方公告与艺人动态发布在公司官网与官方粉丝平台。 关联艺人：旗下艺人与组合信息见官网",
    "photoCredit": "",
    "mapQuery": "JYP엔터테인먼트",
    "capacity": ""
  },
  {
    "id": "yg",
    "name": "YG Entertainment",
    "nameKo": "와이지엔터테인먼트",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "以嘻哈与制作人体系见长的综合娱乐公司，业务涵盖音乐、经纪、演出与时尚。",
    "address": "首尔麻浦区喜雨亭路 1 街 3（合井洞一带办公区）",
    "station": "",
    "website": "https://www.ygfamily.com/",
    "note": "专辑与巡演信息以官网及艺人官方社群公告为准。 关联艺人：旗下艺人与组合信息见 YG Family 官网",
    "photoCredit": "",
    "mapQuery": "YG엔터테인먼트",
    "capacity": ""
  },
  {
    "id": "hybe",
    "name": "HYBE",
    "nameKo": "하이브",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "以多厂牌结构运营的娱乐集团，旗下包括 BIGHIT MUSIC、BELIFT LAB、SOURCE MUSIC、PLEDIS Entertainment、ADOR 等label，业务覆盖音乐、粉丝平台（Weverse）与演出。",
    "address": "首尔龙山区汉江大路 42（龙山一带办公区）",
    "station": "",
    "website": "https://hybecorp.com/",
    "note": "官方活动、专辑与巡演信息通过各厂牌官网与 Weverse 发布。 关联艺人：各厂牌旗下艺人与组合信息见 HYBE 官网 Labels 页面",
    "photoCredit": "",
    "mapQuery": "하이브",
    "capacity": ""
  },
  {
    "id": "starship",
    "name": "STARSHIP Entertainment",
    "nameKo": "스타쉽엔터테인먼트",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "韩国中型娱乐公司，运营多支偶像团体与歌手，业务包含经纪、唱片与演出。",
    "address": "首尔江南区论岘路一带办公区",
    "station": "",
    "website": "https://www.starship-ent.com/",
    "note": "官方公告与活动信息以公司官网与艺人官方社群为准。",
    "photoCredit": "",
    "mapQuery": "스타쉽엔터테인먼트",
    "capacity": ""
  },
  {
    "id": "cube",
    "name": "CUBE Entertainment",
    "nameKo": "큐브엔터테인먼트",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "运营多支偶像团体与独立歌手的娱乐公司，业务覆盖经纪、唱片制作与演出。",
    "address": "首尔江南区三成洞一带办公区",
    "station": "",
    "website": "https://www.cubeent.co.kr/",
    "note": "官方公告以公司官网与艺人官方社群为准。",
    "photoCredit": "",
    "mapQuery": "큐브엔터테인먼트",
    "capacity": ""
  },
  {
    "id": "fnc",
    "name": "FNC Entertainment",
    "nameKo": "에프엔씨엔터테인먼트",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "以乐队与偶像团体并行的娱乐公司，业务涵盖音乐、经纪与影视制作。",
    "address": "首尔江南区清潭洞一带办公区",
    "station": "",
    "website": "https://www.fncent.com/",
    "note": "官方公告与演出信息以公司官网为准。",
    "photoCredit": "",
    "mapQuery": "FNC엔터테인먼트",
    "capacity": ""
  },
  {
    "id": "pledis",
    "name": "PLEDIS Entertainment",
    "nameKo": "플레디스엔터테인먼트",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "HYBE 旗下厂牌之一，运营偶像团体与歌手，以舞台表现力见长。",
    "address": "首尔江南区论岘路一带办公区",
    "station": "",
    "website": "https://www.pledis.co.kr/",
    "note": "官方公告与活动信息通过厂牌官网与 Weverse 发布。",
    "photoCredit": "",
    "mapQuery": "플레디스엔터테인먼트",
    "capacity": ""
  },
  {
    "id": "ador",
    "name": "ADOR",
    "nameKo": "어도어",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "HYBE 旗下厂牌，以视觉与音乐风格统一的企划见长。",
    "address": "首尔龙山区一带办公区",
    "station": "",
    "website": "https://ador.world/",
    "note": "官方公告以厂牌官网与官方粉丝平台为准。",
    "photoCredit": "",
    "mapQuery": "어도어",
    "capacity": ""
  },
  {
    "id": "kq",
    "name": "KQ Entertainment",
    "nameKo": "KQ엔터테인먼트",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "韩国娱乐公司，运营偶像团体与相关音乐业务。",
    "address": "首尔麻浦区一带办公区",
    "station": "",
    "website": "https://www.kqent.com/",
    "note": "官方公告以公司官网与艺人官方社群为准。",
    "photoCredit": "",
    "mapQuery": "KQ엔터테인먼트",
    "capacity": ""
  },
  {
    "id": "rbw",
    "name": "RBW",
    "nameKo": "알비더블유",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "韩国娱乐公司，业务包含经纪、音乐制作与演出，运营多支团体与歌手。",
    "address": "首尔江南区一带办公区",
    "station": "",
    "website": "https://www.rbbridge.com/",
    "note": "官方公告以公司官网为准。",
    "photoCredit": "",
    "mapQuery": "RBW",
    "capacity": ""
  },
  {
    "id": "wakeone",
    "name": "WAKEONE",
    "nameKo": "웨이크원",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "韩国娱乐公司，运营偶像团体与选秀出道组合，业务覆盖经纪与音乐制作。",
    "address": "首尔江南区一带办公区",
    "station": "",
    "website": "https://wake-one.com/",
    "note": "官方公告以公司官网与艺人官方社群为准。",
    "photoCredit": "",
    "mapQuery": "웨이크원",
    "capacity": ""
  },
  {
    "id": "belift",
    "name": "BELIFT LAB",
    "nameKo": "빌리프랩",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "HYBE 旗下厂牌，主要负责选秀企划与偶像团体运营。",
    "address": "首尔龙山区一带办公区",
    "station": "",
    "website": "https://beliftlab.com/",
    "note": "官方公告与活动信息通过厂牌官网与 Weverse 发布。",
    "photoCredit": "",
    "mapQuery": "빌리프랩",
    "capacity": ""
  },
  {
    "id": "source-music",
    "name": "SOURCE MUSIC",
    "nameKo": "쏘스뮤직",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "HYBE 旗下厂牌，运营女团相关音乐业务。",
    "address": "首尔龙山区一带办公区",
    "station": "",
    "website": "https://www.sourcemusic.com/",
    "note": "官方公告以厂牌官网与 Weverse 为准。",
    "photoCredit": "",
    "mapQuery": "쏘스뮤직",
    "capacity": ""
  },
  {
    "id": "kakao-ent",
    "name": "Kakao Entertainment",
    "nameKo": "카카오엔터테인먼트",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "Kakao 旗下的娱乐与内容公司，业务覆盖音乐发行与经纪、影视制作、网漫与网文，同时运营 Melon 音乐平台。",
    "address": "首尔办公区（以官网公布为准）",
    "station": "",
    "website": "https://kakaoent.com/",
    "note": "音乐与演出信息可通过 Melon 与公司官网查询。",
    "photoCredit": "",
    "mapQuery": "카카오엔터테인먼트",
    "capacity": ""
  },
  {
    "id": "ist",
    "name": "IST Entertainment",
    "nameKo": "아이에스티엔터테인먼트",
    "type": "娱乐公司",
    "region": "seoul",
    "area": "首尔",
    "intro": "韩国娱乐公司，运营偶像团体，业务包含经纪与音乐制作。",
    "address": "首尔江南区一带办公区",
    "station": "",
    "website": "https://www.istent.co.kr/",
    "note": "官方公告以公司官网与艺人官方社群为准。",
    "photoCredit": "",
    "mapQuery": "IST엔터테인먼트",
    "capacity": ""
  }
];

export const IMPORTED_TOOLS: UsefulSite[] = [
  {
    "id": "papago",
    "name": "Papago",
    "category": "翻译",
    "usage": "韩语翻译",
    "intro": "Naver 推出的翻译工具，支持中韩、英韩互译、图片翻译与对话翻译，是韩国旅行中最常用的翻译工具。",
    "url": "https://papago.naver.com/"
  },
  {
    "id": "naver-map",
    "name": "Naver Map",
    "category": "地图",
    "usage": "地图与公交导航",
    "intro": "韩国本地最准确的地图，公交、地铁、步行路线与实时到站都可查。",
    "url": "https://map.naver.com/"
  },
  {
    "id": "kakao-map",
    "name": "KakaoMap",
    "category": "地图",
    "usage": "地图与打车",
    "intro": "韩国主流地图之一，与 Kakao T 打车服务打通。",
    "url": "https://map.kakao.com/"
  },
  {
    "id": "visit-korea",
    "name": "Visit Korea",
    "category": "旅游",
    "usage": "韩国旅游发展局官网",
    "intro": "韩国旅游发展局（KTO）官方旅游门户，景点、交通、节庆与旅行攻略。",
    "url": "https://english.visitkorea.or.kr/"
  },
  {
    "id": "visit-seoul",
    "name": "Visit Seoul",
    "category": "旅游",
    "usage": "首尔官方旅游资讯",
    "intro": "首尔市官方旅游网站，景点、活动、购物与交通信息。",
    "url": "https://english.visitseoul.net/"
  },
  {
    "id": "visit-busan",
    "name": "Visit Busan",
    "category": "旅游",
    "usage": "釜山官方旅游资讯",
    "intro": "釜山市官方旅游网站，海滩、美食与节庆信息。",
    "url": "https://www.visitbusan.net/"
  },
  {
    "id": "",
    "name": "",
    "category": "旅游",
    "usage": "",
    "intro": "",
    "url": ""
  },
  {
    "id": "korail",
    "name": "KORAIL",
    "category": "交通",
    "usage": "火车与 KTX 订票",
    "intro": "韩国铁路公社官网，KTX、ITX 与普通列车查询与订票。",
    "url": "https://www.letskorail.com/"
  },
  {
    "id": "srt",
    "name": "SRT",
    "category": "交通",
    "usage": "SRT 高速列车订票",
    "intro": "SR 运营的高速列车官网，从水西站出发查询与订票。",
    "url": "https://etk.srail.kr/"
  },
  {
    "id": "arex",
    "name": "AREX",
    "category": "交通",
    "usage": "机场铁路信息",
    "intro": "仁川机场 ↔ 首尔站的机场铁路官网，查班次与票价。",
    "url": "https://www.arex.or.kr/"
  },
  {
    "id": "tmoney",
    "name": "T-money",
    "category": "交通",
    "usage": "交通卡",
    "intro": "韩国通用交通卡官网，购卡与使用说明。",
    "url": "https://www.t-money.co.kr/"
  },
  {
    "id": "wowpass",
    "name": "WOWPASS",
    "category": "交通",
    "usage": "游客一体卡",
    "intro": "面向外国游客的换汇、支付与交通一体卡。",
    "url": "https://www.wowpass.io/"
  },
  {
    "id": "interpark-ticket",
    "name": "Interpark Ticket",
    "category": "购票",
    "usage": "演出与活动门票",
    "intro": "韩国主要票务平台，演唱会、音乐剧与粉丝见面会。",
    "url": "https://tickets.interpark.com/"
  },
  {
    "id": "yes24-ticket",
    "name": "YES24 Ticket",
    "category": "购票",
    "usage": "演出门票",
    "intro": "韩国主要票务平台之一，演出与签售活动。",
    "url": "https://ticket.yes24.com/"
  },
  {
    "id": "melon-ticket",
    "name": "Melon Ticket",
    "category": "购票",
    "usage": "演出门票",
    "intro": "Melon 旗下票务平台，演唱会与音乐节目门票。",
    "url": "https://ticket.melon.com/"
  },
  {
    "id": "oliveyoung",
    "name": "Olive Young",
    "category": "购物",
    "usage": "美妆药妆",
    "intro": "韩国最大的美妆药妆连锁，全球站支持海外配送。",
    "url": "https://global.oliveyoung.com/"
  },
  {
    "id": "musinsa",
    "name": "MUSINSA",
    "category": "购物",
    "usage": "韩国时尚服饰",
    "intro": "韩国最大的线上时尚平台，集结本土设计师品牌。",
    "url": "https://www.musinsa.com/"
  },
  {
    "id": "ktown4u",
    "name": "Ktown4u",
    "category": "购物",
    "usage": "K-pop 专辑与周边",
    "intro": "面向海外粉丝的专辑与周边电商，支持国际配送。",
    "url": "https://www.ktown4u.com/"
  },
  {
    "id": "withmuu",
    "name": "Withmuu",
    "category": "购物",
    "usage": "K-pop 专辑与周边",
    "intro": "韩国专辑与官方周边平台。",
    "url": "https://www.withmuu.com/"
  },
  {
    "id": "soundwave",
    "name": "Soundwave",
    "category": "购物",
    "usage": "唱片与周边",
    "intro": "韩国线下唱片店与线上商城，常有签售活动。",
    "url": "https://www.sound-wave.co.kr/"
  }
];

export const KPOP_EVENTS: KpopEvent[] = [
  {
    "id": "kyobo-signing",
    "name": "专辑购买签售（周期性活动）",
    "artist": "各艺人不同，见店铺公告",
    "venue": "教保文库光化门店 / Soundwave 等唱片店",
    "city": "首尔",
    "startDate": "2026-01-01",
    "endDate": "2026-12-31",
    "activityType": "official",
    "category": "签售",
    "bookingMethod": "在指定唱片店购买活动专辑后参与抽选，中选名单于店铺官网公布",
    "officialUrl": "https://www.sound-wave.co.kr/",
    "officialAnnouncement": "详情以唱片店官方页面与艺人所属公司公告为准",
    "mapQuery": "교보문고 광화문점",
    "verification": "渠道为唱片店官方站点；具体场次、艺人与日期以店铺公告为准，本站不预设场次。"
  },
  {
    "id": "mnet-plus-audience",
    "name": "音乐节目现场观众申请",
    "artist": "当期出演艺人",
    "venue": "各电视台音乐节目演播厅（首尔）",
    "city": "首尔",
    "startDate": "2026-01-01",
    "endDate": "2026-12-31",
    "activityType": "official",
    "category": "音乐节目",
    "bookingMethod": "通过节目官方平台或官方社群申请，名额抽选制",
    "officialUrl": "https://www.mnetplus.world/",
    "officialAnnouncement": "申请时间与规则见节目官方公告",
    "mapQuery": "CJ ENM 센터",
    "verification": "入口为 Mnet Plus 官方平台；节目与录制安排以官方公告为准。"
  },
  {
    "id": "weverse-notice",
    "name": "官方活动公告（持续更新）",
    "artist": "Weverse 入驻艺人",
    "venue": "线上公告 + 线下场地以公告为准",
    "city": "首尔",
    "startDate": "2026-01-01",
    "endDate": "2026-12-31",
    "activityType": "official",
    "category": "演唱会",
    "bookingMethod": "以 Weverse 公告中的购票渠道为准（Interpark / YES24 / Melon Ticket 等）",
    "officialUrl": "https://weverse.io/",
    "officialAnnouncement": "Weverse 艺人公告板",
    "mapQuery": "서울",
    "verification": "官方粉丝平台公告；本站不复制具体场次信息，仅提供入口。"
  }
];

export const KPOP_CHANNELS: KpopChannel[] = [
  {
    "id": "ktown4u",
    "name": "Ktown4u",
    "category": "专辑店",
    "description": "面向海外粉丝的韩国专辑与周边电商，支持国际配送，常随专辑提供粉丝签名会应募机会。",
    "url": "https://www.ktown4u.com/",
    "official": true
  },
  {
    "id": "withmuu",
    "name": "Withmuu",
    "category": "专辑店",
    "description": "韩国线上线下结合的专辑与周边平台，线上可购买官方周边。",
    "url": "https://www.withmuu.com/",
    "official": true
  },
  {
    "id": "soundwave",
    "name": "Soundwave",
    "category": "专辑店",
    "description": "韩国线下唱片店与线上商城，常有签售活动与限定特典。",
    "url": "https://www.sound-wave.co.kr/",
    "official": true
  },
  {
    "id": "weverse",
    "name": "Weverse",
    "category": "粉丝平台",
    "description": "HYBE 主导的粉丝平台，艺人官方公告、直播、会员与官方周边都在这里发布，也是很多活动的第一手信息源。",
    "url": "https://weverse.io/",
    "official": true
  },
  {
    "id": "bubble",
    "name": "bubble",
    "category": "粉丝平台",
    "description": "付费订阅式艺人消息平台，可收到艺人发送的文字与语音消息。",
    "url": "https://www.bubbleforfans.com/",
    "official": true
  },
  {
    "id": "sm-store",
    "name": "SMTOWN Official Store",
    "category": "官方周边",
    "description": "SM Entertainment 官方周边商店。",
    "url": "https://www.smtownandstore.com/",
    "official": true
  },
  {
    "id": "interpark",
    "name": "Interpark Ticket",
    "category": "票务",
    "description": "韩国主要演出票务平台，演唱会、粉丝见面会多在此发售。",
    "url": "https://tickets.interpark.com/",
    "official": true
  },
  {
    "id": "yes24-ticket",
    "name": "YES24 Ticket",
    "category": "票务",
    "description": "韩国主要票务平台，演出与签售活动发售入口之一。",
    "url": "https://ticket.yes24.com/",
    "official": true
  },
  {
    "id": "melon-ticket",
    "name": "Melon Ticket",
    "category": "票务",
    "description": "Melon 旗下票务平台，部分演唱会与音乐节目门票在此发售。",
    "url": "https://ticket.melon.com/",
    "official": true
  },
  {
    "id": "mnet-plus",
    "name": "Mnet Plus",
    "category": "音乐节目",
    "description": "Mnet 官方平台，音乐节目与选秀相关内容、录影观众申请信息发布处。",
    "url": "https://www.mnetplus.world/",
    "official": true
  }
];

export const KPOP_GUIDES: KpopGuide[] = [
  {
    "id": "album",
    "title": "专辑店",
    "text": "明洞、弘大、狎鸥亭一带有多家线下唱片店，购买专辑常附带粉丝签名会（签售）应募抽选。线上可优先考虑 Ktown4u、Withmuu、Soundwave 的官方商城，注意区分官方店与代购。"
  },
  {
    "id": "merch",
    "title": "官方周边",
    "text": "官方周边以公司官方商城与 Weverse Shop 为主渠道。演唱会现场通常有周边摊位，热门商品需要提前排队，部分会限定每人购买数量。"
  },
  {
    "id": "popup",
    "title": "快闪店",
    "text": "圣水洞、弘大、江南一带常有艺人或品牌的限定快闪店。快闪店多采用预约制或现场排队，信息一般在品牌与艺人官方社群发布，注意核实是否为官方举办。"
  },
  {
    "id": "birthday",
    "title": "生日应援",
    "text": "粉丝自发的生日应援常见于地铁站广告、咖啡厅杯套与大楼 LED。这类活动属于粉丝行为，不代表官方立场；参与众筹时务必核实发起方与账目公开情况。"
  },
  {
    "id": "fansign",
    "title": "签售活动",
    "text": "签售一般通过指定专辑店购买专辑后抽选名额，中选名单在店铺官方页面公布。必须通过官方渠道购买才有效，私下转让的名额风险很高。"
  },
  {
    "id": "music-show",
    "title": "音乐节目",
    "text": "音乐节目（如 M Countdown、Music Bank 等）的现场观众通常需要提前申请或抽选。请在节目官方渠道确认申请方式，不要相信付费代申请。"
  },
  {
    "id": "concert",
    "title": "演唱会",
    "text": "门票主要在 Interpark、YES24、Melon Ticket 发售，部分场次有海外粉丝购票通道。韩国演出普遍实名制，入场需核对证件，购买转售票有无法入场风险。"
  },
  {
    "id": "platform",
    "title": "粉丝平台",
    "text": "Weverse、bubble 等平台是官方公告的一手来源。追星行程安排请以官方公告为准，不要只依赖粉丝转发的信息。"
  }
];

export const KPOP_NOTICE = [
  "本站不发布未经官方确认的具体场次与开票时间，请以主办方与艺人官方公告为准。",
  "官方活动与粉丝自发活动已明确区分：粉丝应援、众筹不属于官方活动。",
  "过期活动会自动标记为「已结束」，不会显示为进行中。",
  "韩国演出多为实名制，购买转售票可能无法入场，请谨慎。"
];

export const COMPANY_NOTICE = "以上地址为公司办公/营业地址。除少数设有对外营业设施（如展示厅、咖啡厅）的公司外，总部大楼不对外开放参观，也没有粉丝接待区。请勿把公司地址当作旅游景点，也不要在大楼附近长时间停留或等待艺人。";
