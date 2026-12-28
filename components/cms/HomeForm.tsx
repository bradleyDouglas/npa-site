'use client';

import { useRef, useState, type FormEvent } from 'react';
import FormExtras from '@/components/FormExtras';
import { useHomeDistrict } from '@/components/cms/HomeDistrict';
import { sendForm } from '@/lib/forms';
import type { DISTRICTS_QUERY_RESULT } from '@/sanity.types';

const fieldClass = 'min-h-12 w-full rounded-lg border border-[#CFC7B7] bg-white px-3.5 text-[17px] text-npa-charcoal';
const labelClass = 'flex flex-col gap-1.5 text-[16px] font-semibold';

export function HomeForm({
  heading,
  lead,
  anchorId,
  districts,
}: {
  heading?: string | null;
  lead?: string | null;
  anchorId?: string | null;
  districts: DISTRICTS_QUERY_RESULT;
}) {
  const { dist, setDist, kind, setKind } = useHomeDistrict();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const view = useRef({
    sending: false,
    setState: (next: { error?: string; sent?: boolean }) => {
      if (next.error !== undefined) setError(next.error);
      if (next.sent !== undefined) setSent(next.sent);
    },
  });
  const current = districts.find((item) => item.number === dist) ?? districts[0];

  const show = (next: 'player' | 'facility') => () => {
    setKind(next);
    setSent(false);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => sendForm(view.current, event, { form: 'home', type: kind }, { sent: true });
  const tab = (on: boolean) =>
    `min-h-11 cursor-pointer rounded-[9px] border-0 text-[17px] font-semibold text-npa-charcoal ${on ? 'bg-white shadow-[0_0_0_1px_#D9D2C4,0_1px_3px_rgba(43,43,43,.1)]' : 'bg-transparent'}`;

  return (
    <section id={anchorId ?? undefined} className="bg-npa-red px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)] text-white">
      <div className="mx-auto grid max-w-[1216px] items-center gap-[clamp(40px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
        <div>
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(48px,6.4cqw,92px)] font-bold uppercase leading-[0.94] text-white">{heading}</h2> : null}
          {lead ? <p className="mt-[22px] mb-0 max-w-[480px] text-[20px] leading-[1.5] text-pretty text-[#FBEDEF]">{lead}</p> : null}
        </div>
        <div className="rounded-[20px] bg-white p-[clamp(20px,2.6cqw,36px)] text-npa-charcoal shadow-[0_24px_48px_-20px_rgba(0,0,0,.4)]">
          {sent ? (
            <div role="status" className="flex flex-col gap-3 py-6">
              <strong className="font-heading text-[44px] font-bold uppercase leading-none">We got your message</strong>
              <span className="text-npa-muted">{`The NPA will be in touch about the ${current?.name ?? ''} district.`}</span>
              <button
                type="button"
                className="min-h-11 self-start rounded-lg border-0 bg-white px-4 text-[16px] font-semibold shadow-[inset_0_0_0_1px_#D9D2C4]"
                onClick={() => setSent(false)}
              >
                Add someone else
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-[18px]">
              <div className="grid grid-cols-2 gap-1 rounded-xl bg-npa-cream p-1">
                <button type="button" onClick={show('player')} aria-pressed={kind === 'player'} className={tab(kind === 'player')}>I want to play</button>
                <button type="button" onClick={show('facility')} aria-pressed={kind === 'facility'} className={tab(kind === 'facility')}>I have courts</button>
              </div>
              {kind === 'facility' ? (
                <label className={labelClass}>
                  Facility name
                  <input name="facility" type="text" autoComplete="organization" required className={fieldClass} />
                </label>
              ) : null}
              <label className={labelClass}>
                Your name
                <input name="fullname" type="text" autoComplete="name" required className={fieldClass} />
              </label>
              <label className={labelClass}>
                Email
                <input name="email" type="email" autoComplete="email" required className={fieldClass} />
              </label>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-[18px]">
                <label className={labelClass}>
                  District
                  <select name="district" value={dist} onChange={(event) => setDist(Number(event.target.value))} className={fieldClass}>
                    {districts.map((item) =>
                      item.number && item.name ? (
                        <option key={item._id} value={item.number}>{item.name}</option>
                      ) : null,
                    )}
                  </select>
                </label>
                {kind === 'player' ? (
                  <label className={labelClass}>
                    Your level
                    <select name="level" className={fieldClass}>
                      {['Not sure yet', '3.0', '3.5', '4.0', '4.5 or higher'].map((level) => (
                        <option key={level}>{level}</option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <label className={labelClass}>
                    Number of courts
                    <input name="courts" type="number" min="1" className={fieldClass} />
                  </label>
                )}
              </div>
              <button className="min-h-[52px] cursor-pointer rounded-lg border-0 bg-npa-red text-[18px] font-semibold text-white" type="submit">
                Get in touch
              </button>
              <FormExtras error={error} />
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
