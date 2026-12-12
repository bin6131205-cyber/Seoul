/**
 * Verified Wikimedia Commons images (freely licensed).
 * Each URL was obtained from the Commons API; attribution is shown in the UI.
 * We deliberately do NOT invent image URLs or reuse AI-generated images as
 * "official photos".
 */
export interface VerifiedPhoto {
  url: string;
  credit: string;
  source: string;
}

export const PHOTOS = {
  seoulSkyline: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Seoul_Night_Skyline_2022.jpg/960px-Seoul_Night_Skyline_2022.jpg',
    credit: 'Wikimedia Commons 贡献者',
    source: 'https://commons.wikimedia.org/wiki/File:Seoul_Night_Skyline_2022.jpg',
  },
  gyeongbokgung: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Front_view_of_Jibokjae_Hall_under_blue_sky_at_Gyeongbokgung_Palace_in_Seoul.jpg/960px-Front_view_of_Jibokjae_Hall_under_blue_sky_at_Gyeongbokgung_Palace_in_Seoul.jpg',
    credit: 'Wikimedia Commons 贡献者',
    source: 'https://commons.wikimedia.org/wiki/File:Front_view_of_Jibokjae_Hall_under_blue_sky_at_Gyeongbokgung_Palace_in_Seoul.jpg',
  },
  gyeonghoeru: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Gyeonghoeru_%28Royal_Banquet_Hall%29_at_Gyeongbokgung_Palace%2C_Seoul.jpg/960px-Gyeonghoeru_%28Royal_Banquet_Hall%29_at_Gyeongbokgung_Palace%2C_Seoul.jpg',
    credit: 'Wikimedia Commons 贡献者',
    source: 'https://commons.wikimedia.org/wiki/File:Gyeonghoeru_(Royal_Banquet_Hall)_at_Gyeongbokgung_Palace,_Seoul.jpg',
  },
  haeundae: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Busan_City_Haeundae_Beach.jpg/960px-Busan_City_Haeundae_Beach.jpg',
    credit: 'Wikimedia Commons 贡献者',
    source: 'https://commons.wikimedia.org/wiki/File:Busan_City_Haeundae_Beach.jpg',
  },
  gwanganBridge: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Gwangan_Bridge1.jpg/960px-Gwangan_Bridge1.jpg',
    credit: 'Wikimedia Commons 贡献者',
    source: 'https://commons.wikimedia.org/wiki/File:Gwangan_Bridge1.jpg',
  },
  gamcheon: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Gamcheon_Culture_Village.jpg/960px-Gamcheon_Culture_Village.jpg',
    credit: 'Wikimedia Commons 贡献者',
    source: 'https://commons.wikimedia.org/wiki/File:Gamcheon_Culture_Village.jpg',
  },
} satisfies Record<string, VerifiedPhoto>;

export const HERO_PHOTO = PHOTOS.gyeongbokgung;
