import { cookies } from 'next/headers';

export const MARKET_COOKIE = 'adm_market';
export const markets = [
  { slug: 'kuwait', name: 'Kuwait' },
  { slug: 'qatar', name: 'Qatar' },
  { slug: 'saudi-arabia', name: 'Saudi Arabia' },
] as const;
export type Market = 'all' | (typeof markets)[number]['slug'];

/** The country the dashboard is currently focused on ('all' = main site and every country). */
export async function getMarket(): Promise<Market> {
  const v = (await cookies()).get(MARKET_COOKIE)?.value;
  return markets.some((m) => m.slug === v) ? (v as Market) : 'all';
}
