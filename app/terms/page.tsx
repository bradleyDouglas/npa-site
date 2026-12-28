import type { Metadata } from 'next';
import LegalPage from '@/components/site/LegalPage';
import { metadataFromSeo } from '@/lib/cms-seo';
import { contact as fallbackContact } from '@/lib/site';
import { getLegalPage, getLegalPageSeo, getSiteSettings } from '@/sanity/lib/fetch';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPageSeo('terms');
  return metadataFromSeo({
    seo: page.seo,
    fallbackTitle: page.title,
    canonical: '/terms',
  });
}

export default async function Page() {
  const [, settings] = await Promise.all([getLegalPage('terms'), getSiteSettings()]);
  const contact = {
    name: settings?.contactName ?? fallbackContact.name,
    email: settings?.email ?? fallbackContact.email,
    phone: settings?.phone ?? fallbackContact.phone,
  };
  return (
    <LegalPage title="Terms" updated="December 28, 2026">
      <p>
        These draft terms cover use of this website, run by the Nebraska Pickleball Association, a for-profit LLC. The Nebraska Pickleball Foundation is a separate nonprofit.
      </p>
      <p>
        A lawyer still needs to review this page before launch. Bracketed items are facts we do not have yet.
      </p>

      <h2>The site</h2>
      <p>
        This site explains the NPA and the events it runs or sanctions. One of them is Nebraska Team Pickleball: 21 districts in 4 sections, a district season from March 8 to April 25, 2027, Sectionals on May 15–16, and the State Championship on May 29–30 in Omaha. Sample standings are not shown on the live site.
      </p>
      <p>
        Sending a form tells us you are interested. It is not a completed registration, a roster spot, or a promise that a team or court time is reserved.
      </p>

      <h2>League play</h2>
      <p>
        A match books 2 courts for 2 hours: a 15-minute warm-up, then 1 hour 45 minutes of match play. Every match is played to the finish, and the teams pay for any extra court time. A match has 6 lines, and four lines win. At 3–3, a singles Dreambreaker is played to 21, win by 1. A line uses rally scoring to 25, win by 1.
      </p>
      <p>
        Standings go by match record, then team points, head-to-head, point differential, and a coin flip. A team earns 1 team point for each line won, plus 1 for winning a Dreambreaker. Ranking points come from NPA-sanctioned events all year.
      </p>

      <h2>Who can play</h2>
      <p>
        Players must be at least 12 years old. Every player signs a waiver, and a parent or guardian signs for players under 18. Registration closes on February 15, 2027. Rosters lock that day, and no players can be added after it.
      </p>

      <h2>Fees</h2>
      <p>
        Published fees are membership $20 a year, league $45 for each team you play on, Sectionals $30, and State $30. Launch offer: the first 250 members get their first year free, and members 251 to 500 pay $10 for their first year.
      </p>
      <p>
        Membership is paid when you register as a member. The league fee is paid when your team registers. Sectionals and State fees are paid before each event. This site does not collect payment. [HOW PLAYERS PAY]
      </p>
      <p>
        The membership fee is non-refundable. A team can withdraw for a refund of its league fees until February 15, 2027.
      </p>

      <h2>Facilities</h2>
      <p>
        A facility that hosts sets its own court fees, and the two teams split them evenly. Sending the facility form starts a conversation. It does not by itself make the facility a host.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Do not send false entries, overload the forms, or try to break into the site. We may ignore or delete abusive submissions.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: {contact.name}, {contact.email}, {contact.phone}.
      </p>
    </LegalPage>
  );
}
