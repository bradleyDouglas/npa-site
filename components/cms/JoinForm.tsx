'use client';

import { useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import FormExtras from '@/components/FormExtras';
import { sendForm } from '@/lib/forms';
import type { DISTRICTS_QUERY_RESULT } from '@/sanity.types';

const DIVISIONS = ["Women's", "Men's", "Women's 50+", "Men's 50+", 'Open'] as const;
const STEPS = ['Team', 'Details', 'Level'] as const;
const BLANK = {
  how: 'captain',
  team: '',
  size: '',
  div: '',
  fullname: '',
  email: '',
  phone: '',
  district: 'Not sure yet',
  dupr: '',
  rating: '',
};

const fieldClass =
  'box-border min-h-[50px] w-full rounded-lg border border-[#CFC7B7] bg-white px-3.5 text-[18px] text-npa-charcoal';
const labelClass = 'flex flex-col gap-1.5 text-[17px] font-semibold';

type JoinValues = typeof BLANK;

function choiceClass(on: boolean) {
  return on
    ? 'bg-[#FBF3F4] shadow-[inset_0_0_0_2px_#B3122E]'
    : 'bg-white shadow-[inset_0_0_0_1px_#CFC7B7]';
}

export function JoinForm({ districts }: { districts: DISTRICTS_QUERY_RESULT }) {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState<JoinValues>({ ...BLANK });
  const [error, setError] = useState('');
  const view = useRef({
    sending: false,
    setState: (next: { error?: string; step?: number }) => {
      if (next.error !== undefined) setError(next.error);
      if (next.step !== undefined) setStep(next.step);
    },
  });

  const put = (key: keyof JoinValues, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const filling = step < 4;
  const sent = step === 4;
  const isCap = values.how === 'captain';
  const isOn = values.how === 'player';
  const is50 = values.div.endsWith('50+');
  const hasD = values.dupr === 'yes';
  const noD = values.dupr === 'no';
  const rating = Number(values.rating);
  const level = Math.floor(rating * 2) / 2;
  const ratingNote =
    !values.rating || rating < 2
      ? 'It sets your first NPA rating.'
      : rating > 5.5
        ? 'Players rated above 5.5 are not eligible for NPA play.'
        : rating > 5
          ? 'Players rated above 5.0 and up to 5.5 can play only in the Open division.'
          : `It sets your first NPA rating. You would start at level ${level.toFixed(1)}.`;
  const first = values.fullname.trim().split(' ')[0];
  const why =
    values.how === 'captain'
      ? ` about ${values.team || 'your team'} and your next steps.`
      : values.how === 'player'
        ? ' once your team is set up.'
        : ' about finding you a team.';

  const next = (event: FormEvent<HTMLFormElement>) => {
    if (step < 3) {
      event.preventDefault();
      setStep(step + 1);
      return;
    }
    sendForm(view.current, event, { form: 'join', ...values }, { step: 4 });
  };

  return (
    <div className="box-border min-w-0 flex-[999_1_540px] rounded-[24px] bg-white p-[clamp(20px,3cqw,44px)] shadow-[0_0_0_1px_#DDD5C4,0_24px_48px_-28px_rgba(43,43,43,.3)]">
      {filling ? (
        <>
          <ol className="mb-[30px] flex list-none gap-2.5 p-0">
            {STEPS.map((label, index) => {
              const number = index + 1;
              const reached = number <= step;
              return (
                <li key={label} className="min-w-0 flex-1">
                  <button
                    type="button"
                    aria-current={step === number ? 'step' : undefined}
                    onClick={() => {
                      if (number < step) setStep(number);
                    }}
                    className={`block min-h-12 w-full cursor-pointer border-0 bg-transparent p-0 text-left text-[16px] font-semibold ${reached ? 'text-npa-ink' : 'text-[#6B665D]'}`}
                  >
                    <span className={`mb-2 block h-1.5 rounded-[3px] ${reached ? 'bg-npa-red' : 'bg-npa-line'}`} />
                    {label}
                  </button>
                </li>
              );
            })}
          </ol>
          {step === 1 ? (
            <form onSubmit={next} className="flex flex-col gap-[22px]">
              <fieldset className="m-0 min-w-0 border-0 p-0">
                <legend className="mb-2 p-0 text-[17px] font-semibold">How are you joining?</legend>
                <div className="flex flex-col gap-2.5">
                  {(
                    [
                      ['captain', 'I am bringing a team', 'You are the captain and the main contact.'],
                      ['player', 'I am on a team', 'Your captain is signing the team up.'],
                      ['need', 'I need a team', 'We will look for a team in your district.'],
                    ] as const
                  ).map(([value, title, note]) => (
                    <label
                      key={value}
                      className={`ch flex min-h-[50px] cursor-pointer items-start gap-3.5 rounded-xl px-[18px] py-4 text-[18px] font-semibold leading-[1.4] ${choiceClass(values.how === value)}`}
                    >
                      <input
                        type="radio"
                        name="how"
                        value={value}
                        checked={values.how === value}
                        onChange={() => put('how', value)}
                        className="mt-0.5 h-[22px] w-[22px] flex-none accent-npa-red"
                      />
                      <span>
                        {title}
                        <br />
                        <span className="text-[16px] font-normal text-npa-muted">{note}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {isCap ? (
                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-[18px]">
                  <label className={labelClass}>
                    Team name
                    <input name="team" type="text" autoComplete="off" required value={values.team} onChange={(event) => put('team', event.target.value)} className={fieldClass} />
                  </label>
                  <label className={labelClass}>
                    Players so far, including you
                    <input name="size" type="number" autoComplete="off" required min={1} max={8} value={values.size} onChange={(event) => put('size', event.target.value)} className={fieldClass} />
                  </label>
                </div>
              ) : null}
              {isOn ? (
                <label className={labelClass}>
                  Your team or captain
                  <input name="team" type="text" autoComplete="off" required value={values.team} onChange={(event) => put('team', event.target.value)} className={fieldClass} />
                </label>
              ) : null}
              <fieldset className="m-0 min-w-0 border-0 p-0">
                <legend className="mb-2 p-0 text-[17px] font-semibold">Division</legend>
                <div className="grid grid-cols-2 gap-2.5">
                  {DIVISIONS.map((name) => (
                    <label
                      key={name}
                      className={`ch flex min-h-[50px] cursor-pointer items-center gap-3.5 rounded-xl px-4 text-[18px] font-semibold leading-[1.4] ${choiceClass(values.div === name)}`}
                    >
                      <input
                        type="radio"
                        name="div"
                        required
                        value={name}
                        checked={values.div === name}
                        onChange={() => put('div', name)}
                        className="m-0 h-[22px] w-[22px] flex-none accent-npa-red"
                      />
                      <span>{name}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {is50 ? <p className="m-0 text-[16px] text-npa-muted">Players must turn 50 or older by December 31, 2027.</p> : null}
              <div className="mt-1.5 flex gap-2.5">
                <button type="submit" className="bp min-h-[52px] flex-1 cursor-pointer rounded-lg border-0 px-5 text-[18px] font-semibold">
                  Next: your details
                </button>
              </div>
              <FormExtras error={error} />
            </form>
          ) : null}
          {step === 2 ? (
            <form onSubmit={next} className="flex flex-col gap-[22px]">
              <label className={labelClass}>
                Your name
                <input name="fullname" type="text" autoComplete="name" required value={values.fullname} onChange={(event) => put('fullname', event.target.value)} className={fieldClass} />
              </label>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-[18px]">
                <label className={labelClass}>
                  Email
                  <input name="email" type="email" autoComplete="email" required value={values.email} onChange={(event) => put('email', event.target.value)} className={fieldClass} />
                </label>
                <label className={labelClass}>
                  <span>
                    Phone <span className="font-normal text-[#6B665D]">(optional)</span>
                  </span>
                  <input name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={(event) => put('phone', event.target.value)} className={fieldClass} />
                </label>
              </div>
              <label className={labelClass}>
                Your district
                <select name="district" value={values.district} onChange={(event) => put('district', event.target.value)} className={fieldClass}>
                  <option>Not sure yet</option>
                  {districts.map((item) => (item.name ? <option key={item._id}>{item.name}</option> : null))}
                </select>
              </label>
              <p className="-mt-2.5 mb-0 text-[16px] text-npa-muted">
                Not sure which one is yours?{' '}
                <Link href="/districts" className="font-semibold">
                  Find it on the map
                </Link>
              </p>
              <div className="mt-1.5 flex gap-2.5">
                <button type="button" className="bs min-h-[52px] cursor-pointer rounded-lg border-0 px-5 text-[18px] font-semibold" onClick={() => setStep(1)}>
                  Back
                </button>
                <button type="submit" className="bp min-h-[52px] flex-1 cursor-pointer rounded-lg border-0 px-5 text-[18px] font-semibold">
                  Next: your level
                </button>
              </div>
              <FormExtras error={error} />
            </form>
          ) : null}
          {step === 3 ? (
            <form onSubmit={next} className="flex flex-col gap-[22px]">
              <fieldset className="m-0 min-w-0 border-0 p-0">
                <legend className="mb-2 p-0 text-[17px] font-semibold">Do you have a DUPR rating?</legend>
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      ['yes', 'Yes'],
                      ['no', 'Not yet'],
                    ] as const
                  ).map(([value, label]) => (
                    <label
                      key={value}
                      className={`ch flex min-h-[50px] cursor-pointer items-center gap-3.5 rounded-xl px-4 text-[18px] font-semibold leading-[1.4] ${choiceClass(values.dupr === value)}`}
                    >
                      <input
                        type="radio"
                        name="dupr"
                        required
                        value={value}
                        checked={values.dupr === value}
                        onChange={() => put('dupr', value)}
                        className="m-0 h-[22px] w-[22px] flex-none accent-npa-red"
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {hasD ? (
                <>
                  <label className={labelClass}>
                    DUPR rating, if you have one
                    <input
                      name="rating"
                      type="number"
                      autoComplete="off"
                      required
                      min={2}
                      max={8}
                      step={0.01}
                      placeholder="3.42"
                      value={values.rating}
                      onChange={(event) => put('rating', event.target.value)}
                      className={fieldClass}
                    />
                  </label>
                  <p className="-mt-2.5 mb-0 text-[16px] leading-[1.45] text-npa-muted">{ratingNote}</p>
                </>
              ) : null}
              {noD ? (
                <p className="m-0 rounded-xl bg-npa-cream px-[18px] py-4 leading-[1.45]">
                  No problem. You will get an 11-question self-rating, and the NPA reviews it to set your starting number.
                </p>
              ) : null}
              <div className="mt-1.5 flex gap-2.5">
                <button type="button" className="bs min-h-[52px] cursor-pointer rounded-lg border-0 px-5 text-[18px] font-semibold" onClick={() => setStep(2)}>
                  Back
                </button>
                <button type="submit" className="bp min-h-[52px] flex-1 cursor-pointer rounded-lg border-0 px-5 text-[18px] font-semibold">
                  Send my sign-up
                </button>
              </div>
              <FormExtras error={error} />
            </form>
          ) : null}
        </>
      ) : null}
      {sent ? (
        <div role="status" className="flex flex-col gap-3.5">
          <strong className="text-balance font-heading text-[clamp(44px,5cqw,64px)] font-bold uppercase leading-[0.95] text-npa-ink">
            You&apos;re on the list, {first}
          </strong>
          <p className="m-0 text-[20px] leading-[1.5] text-npa-muted">The NPA will be in touch{why}</p>
          <div className="mt-2 flex flex-wrap gap-2.5">
            <Link href="/league" className="bp inline-flex min-h-[50px] items-center rounded-lg px-5 text-[17px] font-semibold no-underline">
              Learn the format
            </Link>
            <button
              type="button"
              className="bs min-h-[50px] cursor-pointer rounded-lg border-0 px-5 text-[17px] font-semibold"
              onClick={() => {
                setStep(1);
                setValues({ ...BLANK });
                setError('');
              }}
            >
              Sign up someone else
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
