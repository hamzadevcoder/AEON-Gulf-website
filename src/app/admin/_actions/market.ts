'use server';

import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { requireUser } from '@/server/auth';
import { MARKET_COOKIE, markets } from '@/server/market';

export async function setMarket(fd: FormData) {
  await requireUser();
  const v = String(fd.get('market') ?? 'all');
  const value = markets.some((m) => m.slug === v) ? v : 'all';
  (await cookies()).set(MARKET_COOKIE, value, { path: '/admin', httpOnly: true, sameSite: 'lax', maxAge: 60 * 60 * 24 * 365 });
  const back = String(fd.get('back') ?? '/admin');
  // Only return to a dashboard list page, never to a record that belongs to another country.
  const list = back.match(/^\/admin(\/(pages|services|submissions|countries|guides))?$/);
  redirect(list ? back : '/admin');
}
