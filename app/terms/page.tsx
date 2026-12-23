import type { Metadata } from 'next';
import LegalPage from '@/components/site/LegalPage';
import { contact } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'Terms for using the Nebraska Pickleball Association website and sending a league or facility form.',
  alternates: { canonical: '/terms' },
};

export default function Page() {
  return (
    <LegalPage title="Terms" updated="December 23, 2026">
      <p>
        These draft terms cover use of this website, run by the Nebraska Pickleball Association, a for-profit LLC. The Nebraska Pickleball Foundation is a separate nonprofit.
      </p>
      <p>
        A lawyer still needs to review this page before launch. Bracketed items are facts we do not have yet.
      </p>

      <h2>The site</h2>
      <p>
        This site explains Nebraska Team Pickleball: 21 districts in 4 sections, a season from March 8 to May 2, 2027, Sectionals on May 8, and State on May 29. Sample standings are not shown on the live site.
      </p>
      <p>
        Sending a form tells us you are interested. It is not a completed registration, a roster spot, or a promise that a team or court time is reserved.
      </p>

      <h2>League play</h2>
      <p>
        A match is 2 courts, 90 minutes, and 6 lines. Four lines win. At 3-3, a singles Dreambreaker is played to 21. A line uses rally scoring to 25, win by 1, freeze at 24, with the final point on serve.
      </p>
      <p>
        District tiebreakers, in order, are match record, lines won, head-to-head, and point differential. Ranking points per line, win then loss, are 10/3 in the season, 15/5 at Sectionals, and 20/7 at State, counted over 12 months.
      </p>

      <h2>Fees</h2>
      <p>
        Published fees are membership $15 a year, league $45, Sectionals $30, and State $30. This site does not collect payment. [HOW PLAYERS PAY, AND WHEN] [REGISTRATION DEADLINE]
      </p>

      <h2>Facilities</h2>
      <p>
        A facility that hosts sets its own court fees. Sending the facility form starts a conversation. It does not by itself make the facility a host.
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
