import { CardGridSection } from '@/components/cms/CardGridSection';
import { CtaBannerSection } from '@/components/cms/CtaBannerSection';
import { DistrictDirectorySection } from '@/components/cms/DistrictDirectorySection';
import { DistrictFinderSection } from '@/components/cms/DistrictFinderSection';
import { DistrictForm } from '@/components/cms/DistrictForm';
import { DistrictsHero } from '@/components/cms/DistrictsHero';
import { DistrictsPageProvider } from '@/components/cms/DistrictsPage';
import { FacilityForm } from '@/components/cms/FacilityForm';
import { FacilityMapSection } from '@/components/cms/FacilityMapSection';
import { FacilityPlannerProvider } from '@/components/cms/FacilityPlanner';
import { FaqListSection } from '@/components/cms/FaqListSection';
import { HeroSection } from '@/components/cms/HeroSection';
import { HomeDistrictProvider } from '@/components/cms/HomeDistrict';
import { HomeForm } from '@/components/cms/HomeForm';
import { InPageNav } from '@/components/cms/InPageNav';
import { JoinSignup } from '@/components/cms/JoinSignup';
import { LeagueForm } from '@/components/cms/LeagueForm';
import { MembershipOfferSection } from '@/components/cms/MembershipOfferSection';
import { NextTournamentCard } from '@/components/cms/NextTournamentCard';
import { RatingsSection } from '@/components/cms/RatingsSection';
import { ResultsBoardSection } from '@/components/cms/ResultsBoardSection';
import { ResultsHero } from '@/components/cms/ResultsHero';
import { ResultsPageProvider, type ResultsTab } from '@/components/cms/ResultsPage';
import { SeasonCalendarSection } from '@/components/cms/SeasonCalendarSection';
import { SplitContentSection } from '@/components/cms/SplitContentSection';
import { SpotShareSection } from '@/components/cms/SpotShareSection';
import { StandingsSection } from '@/components/cms/StandingsSection';
import { TimelineSection } from '@/components/cms/TimelineSection';
import { TournamentListSection } from '@/components/cms/TournamentListSection';
import { portableParagraphs } from '@/lib/cms';
import { nextTournament, tournamentHeroLead } from '@/lib/cms-tournaments';
import CourtSheet from '@/components/facilities/CourtSheet';
import DivisionFinder from '@/components/league/DivisionFinder';
import MatchNight from '@/components/league/MatchNight';
import type {
  DISTRICTS_QUERY_RESULT,
  HOST_CLUBS_QUERY_RESULT,
  LEAGUE_SETTINGS_QUERY_RESULT,
  PAGE_QUERY_RESULT,
  SITE_SETTINGS_QUERY_RESULT,
  TOURNAMENTS_QUERY_RESULT,
} from '@/sanity.types';

type MarketingTemplate = NonNullable<NonNullable<PAGE_QUERY_RESULT>['marketingTemplate']>;
type ListingTemplate = NonNullable<NonNullable<PAGE_QUERY_RESULT>['listingTemplate']>;
type DataTemplate = NonNullable<NonNullable<PAGE_QUERY_RESULT>['dataTemplate']>;
type Hero =
  | NonNullable<MarketingTemplate['hero']>[number]
  | NonNullable<ListingTemplate['hero']>[number]
  | NonNullable<DataTemplate['hero']>[number];
type BodySection =
  | NonNullable<MarketingTemplate['body']>[number]
  | NonNullable<ListingTemplate['body']>[number]
  | NonNullable<DataTemplate['body']>[number];

function renderBodySection(
  section: BodySection,
  districts: DISTRICTS_QUERY_RESULT,
  league: LEAGUE_SETTINGS_QUERY_RESULT,
  clubs: HOST_CLUBS_QUERY_RESULT,
  settings: SITE_SETTINGS_QUERY_RESULT,
  directoryNote?: string | null,
  tournaments: TOURNAMENTS_QUERY_RESULT = [],
  today = '',
  preseason = true,
) {
  switch (section._type) {
    case 'inPageNav':
      return <InPageNav key={section._key} items={section.items} />;
    case 'splitContent':
      if (section.widget === 'matchNight') {
        return <MatchNight key={section._key} heading={section.heading} body={section.body} anchorId={section.anchorId} />;
      }
      if (section.widget === 'divisionFinder') {
        return <DivisionFinder key={section._key} heading={section.heading} body={section.body} anchorId={section.anchorId} />;
      }
      if (section.widget === 'ratingScale' || section.anchorId === 'ratings') {
        return <RatingsSection key={section._key} heading={section.heading} body={section.body} anchorId={section.anchorId} />;
      }
      if (section.widget === 'standingsOrder' || section.anchorId === 'rankings') {
        return (
          <StandingsSection
            key={section._key}
            heading={section.heading}
            body={section.body}
            ctas={section.ctas}
            anchorId={section.anchorId}
          />
        );
      }
      if (section.widget === 'seasonCalendar') {
        return <SeasonCalendarSection key={section._key} heading={section.heading} body={section.body} anchorId={section.anchorId} />;
      }
      if (section.widget === 'courtSheet') {
        return <CourtSheet key={section._key} heading={section.heading} body={section.body} anchorId={section.anchorId} />;
      }
      if (section.media === 'map' && section.tone === 'cream') {
        return (
          <FacilityMapSection
            key={section._key}
            heading={section.heading}
            body={section.body}
            anchorId={section.anchorId}
            clubs={clubs}
            districts={districts}
          />
        );
      }
      return (
        <SplitContentSection
          key={section._key}
          eyebrow={'eyebrow' in section ? section.eyebrow : null}
          heading={section.heading}
          body={section.body}
          media={section.media}
          mediaSide={section.mediaSide}
          widget={section.widget}
          ctas={section.ctas}
          anchorId={section.anchorId}
          tone={section.tone}
          framed={section.media === 'map' && section.tone === 'charcoal'}
          registrationClose={league?.registrationClose}
          seasonStart={league?.seasonStart}
        />
      );
    case 'cardGrid':
      return (
        <CardGridSection
          key={section._key}
          heading={section.heading}
          lead={section.lead}
          look={section.look}
          cards={section.cards}
          anchorId={section.anchorId}
          tone={section.tone}
        />
      );
    case 'membershipOffer':
      return (
        <MembershipOfferSection
          key={section._key}
          heading={section.heading}
          lead={section.lead}
          cards={section.cards}
          ctas={'ctas' in section ? section.ctas : null}
          look={'look' in section ? section.look : null}
          anchorId={section.anchorId}
        />
      );
    case 'districtFinder':
      return (
        <DistrictFinderSection
          key={section._key}
          heading={section.heading}
          lead={section.lead}
          anchorId={section.anchorId}
          districts={districts}
        />
      );
    case 'districtDirectory':
      return (
        <DistrictDirectorySection
          key={section._key}
          heading={section.heading}
          lead={section.lead}
          note={directoryNote}
          look={'look' in section ? section.look : null}
          anchorId={section.anchorId}
          districts={districts}
        />
      );
    case 'timeline':
      return (
        <TimelineSection
          key={section._key}
          heading={section.heading}
          lead={section.lead}
          items={section.items}
          look={'look' in section ? section.look : null}
          tone={section.tone}
          anchorId={section.anchorId}
        />
      );
    case 'richTextSection':
      if (section.anchorId === 'spots') {
        return (
          <SpotShareSection
            key={section._key}
            heading={section.heading}
            body={section.body}
            anchorId={section.anchorId}
            districts={districts}
          />
        );
      }
      return null;
    case 'faqList':
      return (
        <FaqListSection
          key={section._key}
          heading={section.heading}
          layout={section.layout}
          faqs={section.faqs}
          anchorId={section.anchorId}
        />
      );
    case 'ctaBanner':
      return (
        <CtaBannerSection
          key={section._key}
          heading={section.heading}
          lead={section.lead}
          ctas={section.ctas}
          anchorId={section.anchorId}
          tone={section.tone}
          look={'look' in section ? section.look : null}
        />
      );
    case 'resultsBoard':
      return (
        <ResultsBoardSection
          key={section._key}
          heading={section.heading}
          lead={section.lead}
          board={section.board}
          orderHeading={section.orderHeading}
          orderItems={section.orderItems}
          asideHeading={section.asideHeading}
          asideLead={section.asideLead}
          asideCtas={section.asideCtas}
          anchorId={section.anchorId}
          districts={districts}
          preseason={preseason}
        />
      );
    case 'tournamentList':
      return (
        <TournamentListSection
          key={section._key}
          heading={section.heading}
          lead={section.lead}
          groups={section.groups}
          anchorId={section.anchorId}
          tournaments={tournaments}
          today={today}
          showPoints={league?.showTournamentPoints}
        />
      );
    case 'formBlock':
      if (section.formId === 'home') {
        return (
          <HomeForm
            key={section._key}
            heading={section.heading}
            lead={section.lead}
            anchorId={section.anchorId}
            districts={districts}
          />
        );
      }
      if (section.formId === 'league') {
        return (
          <LeagueForm
            key={section._key}
            heading={section.heading}
            lead={section.lead}
            anchorId={section.anchorId}
            districts={districts}
          />
        );
      }
      if (section.formId === 'district') {
        return (
          <DistrictForm
            key={section._key}
            heading={section.heading}
            lead={section.lead}
            anchorId={section.anchorId}
            districts={districts}
          />
        );
      }
      if (section.formId === 'facility') {
        return (
          <FacilityForm
            key={section._key}
            heading={section.heading}
            lead={section.lead}
            anchorId={section.anchorId}
            districts={districts}
            settings={settings}
          />
        );
      }
      return null;
    default:
      return null;
  }
}

export function PageBuilder({
  hero,
  body,
  districts,
  league,
  clubs = [],
  settings = null,
  tournaments = [],
  today = '',
  days = 0,
  startTab = 'teams',
}: {
  hero?: Hero[] | null;
  body?: BodySection[] | null;
  districts: DISTRICTS_QUERY_RESULT;
  league: LEAGUE_SETTINGS_QUERY_RESULT;
  clubs?: HOST_CLUBS_QUERY_RESULT;
  settings?: SITE_SETTINGS_QUERY_RESULT;
  tournaments?: TOURNAMENTS_QUERY_RESULT;
  today?: string;
  days?: number;
  startTab?: ResultsTab;
}) {
  const firstHero = hero?.[0];
  const sections = body ?? [];
  const about = sections[0]?._type === 'splitContent' && sections[0].media === 'map' ? sections[0] : null;
  const joinSignup = firstHero?.widget === 'joinForm' || (firstHero?.tone === 'cream' && firstHero?.layout === 'banner');
  const districtsMap = firstHero?.widget === 'map';
  const resultsTabs = firstHero?.widget === 'resultsTabs';
  const needsResults = resultsTabs || sections.some((section) => section._type === 'resultsBoard');
  const preseason = league?.seasonPhase !== 'season';
  const nextUp = firstHero?.widget === 'nextTournament' ? nextTournament(tournaments, today) : null;
  const heroLead =
    firstHero?.widget === 'nextTournament'
      ? tournamentHeroLead(firstHero.lead, league?.showTournamentPoints)
      : firstHero?.lead;
  const joinForm = joinSignup ? sections.find((section) => section._type === 'formBlock' && section.formId === 'join') : null;
  const feeSummary = joinSignup ? sections.find((section) => section._type === 'feeSummary') : null;
  const spots = sections.find((section) => section._type === 'richTextSection' && section.anchorId === 'spots');
  const directoryNote = spots && 'body' in spots ? portableParagraphs(spots.body).find((text) => text.startsWith('Population:')) : null;
  const rest = about
    ? sections.slice(1)
    : joinSignup
      ? sections.filter((section) => section !== joinForm && section !== feeSummary)
      : districtsMap
        ? sections.filter((section) => section._type !== 'districtFinder')
        : sections;
  const needsHomeDistrict = sections.some(
    (section) => section._type === 'districtFinder' || (section._type === 'formBlock' && section.formId === 'home'),
  );
  const needsFacilityPlanner =
    firstHero?.widget === 'courtCalculator' || sections.some((section) => section._type === 'splitContent' && section.widget === 'seasonCalendar');

  const content = (
    <>
      {firstHero ? (
        <HeroSection
          heading={firstHero.heading}
          lead={heroLead}
          ctas={firstHero.ctas}
          layout={firstHero.layout}
          widget={firstHero.widget}
          tone={firstHero.tone}
          withCourt={Boolean(about)}
          hostClub={clubs[0] ?? null}
        >
          {about ? renderBodySection(about, districts, league, clubs, settings, undefined, tournaments, today, preseason) : null}
          {joinSignup ? (
            <JoinSignup
              districts={districts}
              league={league}
              formAnchor={joinForm && 'anchorId' in joinForm ? joinForm.anchorId : 'join'}
              feeHeading={feeSummary && 'heading' in feeSummary ? feeSummary.heading : null}
              feeLead={feeSummary && 'lead' in feeSummary ? feeSummary.lead : null}
              feeAnchor={feeSummary && 'anchorId' in feeSummary ? feeSummary.anchorId : 'cost'}
            />
          ) : null}
          {districtsMap ? <DistrictsHero heading={firstHero.heading} districts={districts} /> : null}
          {firstHero.widget === 'nextTournament' ? <NextTournamentCard event={nextUp} /> : null}
          {resultsTabs ? <ResultsHero heading={firstHero.heading} days={days} preseason={preseason} /> : null}
        </HeroSection>
      ) : null}
      {rest.map((section) => renderBodySection(section, districts, league, clubs, settings, directoryNote, tournaments, today, preseason))}
    </>
  );

  const withDistrict = needsHomeDistrict ? <HomeDistrictProvider>{content}</HomeDistrictProvider> : content;
  const withPlanner = needsFacilityPlanner ? <FacilityPlannerProvider>{withDistrict}</FacilityPlannerProvider> : withDistrict;
  const withDistrictsPage = districtsMap ? <DistrictsPageProvider>{withPlanner}</DistrictsPageProvider> : withPlanner;
  return needsResults ? <ResultsPageProvider startTab={startTab}>{withDistrictsPage}</ResultsPageProvider> : withDistrictsPage;
}
