import { FeeSummary } from '@/components/cms/FeeSummary';
import { JoinForm } from '@/components/cms/JoinForm';
import type { DISTRICTS_QUERY_RESULT, LEAGUE_SETTINGS_QUERY_RESULT } from '@/sanity.types';

export function JoinSignup({
  districts,
  league,
  formAnchor,
  feeHeading,
  feeLead,
  feeAnchor,
}: {
  districts: DISTRICTS_QUERY_RESULT;
  league: LEAGUE_SETTINGS_QUERY_RESULT;
  formAnchor?: string | null;
  feeHeading?: string | null;
  feeLead?: string | null;
  feeAnchor?: string | null;
}) {
  return (
    <div id={formAnchor ?? undefined} className="mt-10 flex flex-wrap items-start gap-6">
      <JoinForm districts={districts} />
      <FeeSummary heading={feeHeading} lead={feeLead} anchorId={feeAnchor} league={league} />
    </div>
  );
}
