'use client';

import { useRef, useState, type FormEvent } from 'react';
import FormExtras from '@/components/FormExtras';
import { useDistrictsPage } from '@/components/cms/DistrictsPage';
import { sendForm } from '@/lib/forms';
import type { DISTRICTS_QUERY_RESULT } from '@/sanity.types';

const fieldClass = 'min-h-12 w-full rounded-lg border border-[#CFC7B7] bg-white px-3.5 text-[17px] text-npa-charcoal';
const labelClass = 'flex flex-col gap-1.5 text-[16px] font-semibold';

export function DistrictForm({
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
  const { dist, setDist } = useDistrictsPage();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const view = useRef({
    sending: false,
    setState: (next: { error?: string; sent?: boolean }) => {
      if (next.error !== undefined) setError(next.error);
      if (next.sent !== undefined) setSent(next.sent);
    },
  });
  const submit = (event: FormEvent<HTMLFormElement>) => sendForm(view.current, event, { form: 'district' }, { sent: true });
  const feeStart = lead?.indexOf('$20 a year') ?? -1;
  const intro = feeStart > 0 ? lead?.slice(0, feeStart).trim() : lead;
  const fees = feeStart > 0 ? lead?.slice(feeStart).trim() : null;

  return (
    <section id={anchorId ?? undefined} className="bg-npa-red px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)] text-white">
      <div className="mx-auto grid max-w-[1216px] items-center gap-[clamp(40px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
        <div>
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(48px,6.4cqw,92px)] font-bold uppercase leading-[0.94] text-white">{heading}</h2> : null}
          {intro ? <p className="mt-[22px] mb-0 max-w-[480px] text-[20px] leading-[1.5] text-pretty text-[#FBEDEF]">{intro}</p> : null}
          {fees ? <p className="mt-[18px] mb-0 max-w-[480px] text-[#FBEDEF]">{fees}</p> : null}
        </div>
        <div className="rounded-[20px] bg-white p-[clamp(20px,2.6cqw,36px)] text-npa-charcoal shadow-[0_24px_48px_-20px_rgba(0,0,0,.4)]">
          {sent ? (
            <div role="status" className="flex flex-col gap-3 py-6">
              <strong className="font-heading text-[44px] font-bold uppercase leading-none">You&apos;re on the list</strong>
              <span className="text-npa-muted">The NPA will be in touch.</span>
              <button
                type="button"
                className="cms-secondary min-h-11 self-start rounded-lg border-0 bg-white px-4 text-[16px] font-semibold shadow-[inset_0_0_0_1px_#D9D2C4]"
                onClick={() => setSent(false)}
              >
                Add someone else
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-[18px]">
              <fieldset className="m-0 min-w-0 border-0 p-0">
                <legend className="mb-1.5 p-0 text-[16px] font-semibold">Do you have a team?</legend>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-2.5">
                  <label className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-lg border border-[#CFC7B7] px-3.5 text-[17px] font-medium">
                    <input type="radio" name="team" value="yes" defaultChecked className="m-0 h-5 w-5 accent-npa-red" />
                    Yes, I have a team
                  </label>
                  <label className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-lg border border-[#CFC7B7] px-3.5 text-[17px] font-medium">
                    <input type="radio" name="team" value="no" className="m-0 h-5 w-5 accent-npa-red" />
                    I need a team
                  </label>
                </div>
              </fieldset>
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
                        <option key={item._id} value={item.number}>
                          {item.name}
                        </option>
                      ) : null,
                    )}
                  </select>
                </label>
                <label className={labelClass}>
                  Your level
                  <select name="level" className={fieldClass} defaultValue="Not sure yet">
                    {['Not sure yet', '3.0', '3.5', '4.0', '4.5 or higher'].map((level) => (
                      <option key={level}>{level}</option>
                    ))}
                  </select>
                </label>
              </div>
              <button className="min-h-[52px] cursor-pointer rounded-lg border-0 bg-npa-red text-[18px] font-semibold text-white" type="submit">
                Join the NPA
              </button>
              <FormExtras error={error} />
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
