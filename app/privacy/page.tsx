import type { Metadata } from 'next';
import LegalPage from '@/components/site/LegalPage';
import { metadataFromSeo } from '@/lib/cms-seo';
import { contact as fallbackContact } from '@/lib/site';
import { getLegalPage, getLegalPageSeo, getSiteSettings } from '@/sanity/lib/fetch';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPageSeo('privacy');
  return metadataFromSeo({
    seo: page.seo,
    fallbackTitle: page.title,
    canonical: '/privacy',
  });
}

export default async function Page() {
  const [, settings] = await Promise.all([getLegalPage('privacy'), getSiteSettings()]);
  const contact = {
    name: settings?.contactName ?? fallbackContact.name,
    email: settings?.email ?? fallbackContact.email,
    phone: settings?.phone ?? fallbackContact.phone,
  };
  return (
    <LegalPage title="Privacy" updated="December 28, 2026">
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

      <p>
        Registering as a player is a separate step from the forms on this site. It will also ask for a profile photo and the home address on your ID. We use the address to set your district. The photo goes on your player profile.
      </p>

      <h2>Why we collect it</h2>
      <p>
        We use form entries to follow up about the 2027 season. The thank-you message says the NPA will be in touch. Every form goes to one NPA inbox.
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
        You can ask to see, correct, or delete the details you sent us. Write to {contact.email}.
      </p>

      <h2>Children</h2>
      <p>Players must be at least 12 years old. A parent or guardian signs the waiver for players under 18, and those players' photos are hidden from the public.</p>

      <h2>Changes</h2>
      <p>If this policy changes, we will update the date at the top of this page.</p>
    </LegalPage>
  );
}
