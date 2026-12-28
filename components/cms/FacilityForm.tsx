'use client';

import { useRef, useState, type FormEvent } from 'react';
import FormExtras from '@/components/FormExtras';
import { sendForm } from '@/lib/forms';
import type { DISTRICTS_QUERY_RESULT, SITE_SETTINGS_QUERY_RESULT } from '@/sanity.types';

const fieldClass = 'min-h-12 w-full rounded-lg border border-[#CFC7B7] bg-white px-3.5 text-[17px] text-npa-charcoal';
const labelClass = 'flex flex-col gap-1.5 text-[16px] font-semibold';

export function FacilityForm({
  heading,
  lead,
  anchorId,
  districts,
  settings,
}: {
  heading?: string | null;
  lead?: string | null;
  anchorId?: string | null;
  districts: DISTRICTS_QUERY_RESULT;
  settings?: SITE_SETTINGS_QUERY_RESULT;
}) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const view = useRef({
    sending: false,
    setState: (next: { error?: string; sent?: boolean }) => {
      if (next.error !== undefined) setError(next.error);
      if (next.sent !== undefined) setSent(next.sent);
    },
  });
  const submit = (event: FormEvent<HTMLFormElement>) => sendForm(view.current, event, { form: 'facility' }, { sent: true });
  const email = settings?.email;

  return (
    <section id={anchorId ?? undefined} className="bg-npa-red px-[clamp(20px,2.2cqw,32px)] py-[clamp(72px,7.2cqw,104px)] text-white">
      <div className="mx-auto grid max-w-[1216px] items-center gap-[clamp(36px,5cqw,72px)] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
        <div>
          {heading ? <h2 className="m-0 text-balance font-heading text-[clamp(48px,6.4cqw,92px)] font-bold uppercase leading-[0.94] text-white">{heading}</h2> : null}
          {lead ? <p className="mt-[22px] mb-0 max-w-[480px] text-[20px] leading-[1.5] text-pretty text-[#FBEDEF]">{lead}</p> : null}
          <p className="mt-[22px] mb-0 text-[#FBEDEF]">
            {`Rather talk? ${settings?.contactName ?? '[NAME]'}, ${settings?.phone ?? '[PHONE]'}`}
            {email ? (
              <>
                <br />
                <a className="cms-mail break-words" href={`mailto:${email}`}>
                  {email}
                </a>
              </>
            ) : null}
          </p>
        </div>
        <div className="rounded-[20px] bg-white p-[clamp(20px,2.6cqw,36px)] text-npa-charcoal shadow-[0_24px_48px_-20px_rgba(0,0,0,.4)]">
          {sent ? (
            <div role="status" className="flex flex-col gap-3 py-6">
              <strong className="font-heading text-[44px] font-bold uppercase leading-none">Thanks for stepping up</strong>
              <span className="text-npa-muted">The NPA will be in touch about court times.</span>
              <button
                type="button"
                className="cms-secondary min-h-11 self-start rounded-lg border-0 bg-white px-4 text-[16px] font-semibold shadow-[inset_0_0_0_1px_#D9D2C4]"
                onClick={() => setSent(false)}
              >
                Add another facility
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-[18px]">
              <label className={labelClass}>
                Facility name
                <input name="facility" type="text" autoComplete="organization" required className={fieldClass} />
              </label>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-[18px]">
                <label className={labelClass}>
                  District
                  <select name="district" className={fieldClass} defaultValue="Not sure">
                    <option>Not sure</option>
                    {districts.map((item) => (item.name ? <option key={item._id}>{item.name}</option> : null))}
                  </select>
                </label>
                <label className={labelClass}>
                  Number of courts
                  <input name="courts" type="number" min="1" required className={fieldClass} />
                </label>
              </div>
              <label className={labelClass}>
                Your name
                <input name="fullname" type="text" autoComplete="name" required className={fieldClass} />
              </label>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-[18px]">
                <label className={labelClass}>
                  Email
                  <input name="email" type="email" autoComplete="email" required className={fieldClass} />
                </label>
                <label className={labelClass}>
                  <span>
                    Phone <span className="font-normal text-[#6B665D]">(optional)</span>
                  </span>
                  <input name="phone" type="tel" autoComplete="tel" className={fieldClass} />
                </label>
              </div>
              <button className="min-h-[52px] cursor-pointer rounded-lg border-0 bg-npa-red text-[18px] font-semibold text-white" type="submit">
                Partner with us
              </button>
              <FormExtras error={error} />
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
