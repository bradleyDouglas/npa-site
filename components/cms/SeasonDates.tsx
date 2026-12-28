import { shortDate } from '@/lib/cms';

type SeasonDatesProps = {
  registrationClose?: string | null;
  seasonStart?: string | null;
};

export function SeasonDates({ registrationClose, seasonStart }: SeasonDatesProps) {
  const closeLabel = shortDate(registrationClose);
  const startLabel = shortDate(seasonStart);
  if (!closeLabel && !startLabel) return null;

  return (
    <dl className="m-0 grid grid-cols-2 gap-3">
      {closeLabel ? (
        <div className="flex flex-col rounded-[18px] bg-[#3A3A3A] p-[clamp(18px,2.2cqw,28px)]">
          <dt className="font-semibold">Registration closes</dt>
          <dd className="order-first m-0 mb-3 font-heading text-[clamp(48px,5.6cqw,80px)] font-bold uppercase leading-[0.95] whitespace-nowrap text-[#E5B53C]">
            {closeLabel}
          </dd>
          <dd className="m-0 mt-1 text-[16px] text-[#C9C3B6]">Rosters lock that day, and no players can be added after it.</dd>
        </div>
      ) : null}
      {startLabel ? (
        <div className="flex flex-col rounded-[18px] bg-npa-red p-[clamp(18px,2.2cqw,28px)]">
          <dt className="font-semibold text-white">First matches</dt>
          <dd className="order-first m-0 mb-3 font-heading text-[clamp(48px,5.6cqw,80px)] font-bold uppercase leading-[0.95] whitespace-nowrap text-white">
            {startLabel}
          </dd>
          <dd className="m-0 mt-1 text-[16px] text-[#FBEDEF]">The season runs 7 weeks, to April 25.</dd>
        </div>
      ) : null}
    </dl>
  );
}
