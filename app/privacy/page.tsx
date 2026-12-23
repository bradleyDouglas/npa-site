import type { Metadata } from 'next';
import LegalPage from '@/components/site/LegalPage';
import { contact } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How the Nebraska Pickleball Association handles names, emails, and other details sent through this site.',
  alternates: { canonical: '/privacy' },
};

export default function Page() {
  return (
    <LegalPage title="Privacy" updated="December 23, 2026">
      <p>
        This draft describes how the Nebraska Pickleball Association, a for-profit LLC, handles information collected on this website. The Nebraska Pickleball Foundation is a separate nonprofit. This policy does not cover the Foundation.
      </p>
      <p>
        A lawyer still needs to review this page before launch. Bracketed items are facts we do not have yet.
      </p>

      <h2>What we collect</h2>
      <p>The forms on this site can ask for:</p>
      <ul>
        <li>Your name and email address</li>
        <li>A phone number, if you choose to give one</li>
        <li>Your district, playing level, and whether you have a team</li>
        <li>On the Join form: how you are joining, team name, team size, division, and DUPR rating if you have one</li>
        <li>On facility forms: the facility name and number of courts</li>
      </ul>
      <p>
        We also receive standard technical data from the host, such as IP address and browser type, when you load a page or send a form. A hidden field is used only to catch simple spam.
      </p>

      <h2>Why we collect it</h2>
      <p>
        We use form entries to follow up about the 2027 season. The thank-you message says a District Coordinator will be in touch. Until coordinator routing is decided, every form goes to one inbox.
      </p>
      <p>
        We use visit counts to see whether the site is working. Form submissions are the main result we count.
      </p>

      <h2>Who receives it</h2>
      <p>
        Entries are sent by email through Resend, or to another destination we set later. The public contact on this site is {contact.name}, {contact.email}, {contact.phone}. Hosting is on Vercel. Analytics, when enabled, are Vercel Web Analytics.
      </p>
      <p>We do not sell personal information.</p>

      <h2>How long we keep it</h2>
      <p>[HOW LONG FORM ENTRIES ARE KEPT]</p>

      <h2>Your choices</h2>
      <p>
        You can ask to see, correct, or delete the details you sent us. Write to {contact.email}. If that address is still a placeholder, use the inbox that received your form until the public contact is published.
      </p>

      <h2>Children</h2>
      <p>[WHETHER PLAYERS UNDER 18 MAY JOIN, AND HOW A PARENT OR GUARDIAN SIGNS UP]</p>

      <h2>Changes</h2>
      <p>If this policy changes, we will update the date at the top of this page.</p>
    </LegalPage>
  );
}
