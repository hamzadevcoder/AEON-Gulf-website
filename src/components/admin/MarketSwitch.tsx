'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { setMarket } from '@/app/admin/_actions/market';

/** Dashboard-wide country picker: "All / Main site" or one country. */
export function MarketSwitch({ value, options }: { value: string; options: { slug: string; name: string }[] }) {
  const form = useRef<HTMLFormElement>(null);
  const pathname = usePathname();
  const back = pathname.replace(/^(\/admin\/[a-z]+)\/.+$/, '$1');
  return (
    <form ref={form} action={setMarket} className="adm-market">
      <label>
        <span>Country</span>
        <select name="market" defaultValue={value} onChange={() => form.current?.requestSubmit()}>
          <option value="all">All countries · Main site</option>
          {options.map((o) => (
            <option key={o.slug} value={o.slug}>
              {o.name}
            </option>
          ))}
        </select>
      </label>
      <input type="hidden" name="back" value={back} />
    </form>
  );
}
