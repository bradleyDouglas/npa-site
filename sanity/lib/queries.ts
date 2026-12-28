import { defineQuery } from 'next-sanity';

const faqFields = /* groq */ `
  _id,
  question,
  answer
`;

const sectionFields = /* groq */ `
  ...,
  _type == "faqList" => {
    faqs[]->{
      ${faqFields}
    }
  }
`;

const marketingTemplateFields = /* groq */ `
  hero[]{ ${sectionFields} },
  body[]{ ${sectionFields} }
`;

const linkFields = /* groq */ `
  _key,
  label,
  kind,
  href,
  "path": select(
    kind == "internal" && internal->_type == "homePage" => "/",
    kind == "internal" && defined(internal->slug.current) => "/" + internal->slug.current,
    path
  )
`;

const ctaFields = /* groq */ `
  look,
  link{ ${linkFields} }
`;

export const HOME_PAGE_QUERY = defineQuery(/* groq */ `
  *[_id == "homePage"][0]{
    _id,
    title,
    seo,
    marketingTemplate{
      ${marketingTemplateFields}
    }
  }
`);

export const PAGE_QUERY = defineQuery(/* groq */ `
  *[_type == "page" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    template,
    seo,
    marketingTemplate{
      ${marketingTemplateFields}
    },
    listingTemplate{
      hero[]{ ${sectionFields} },
      body[]{ ${sectionFields} }
    },
    dataTemplate{
      hero[]{ ${sectionFields} },
      body[]{ ${sectionFields} }
    }
  }
`);

export const LEGAL_PAGE_QUERY = defineQuery(/* groq */ `
  *[_type == "legalPage" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    seo,
    legalTemplate{
      body
    }
  }
`);

export const SITE_SETTINGS_QUERY = defineQuery(/* groq */ `
  *[_id == "siteSettings"][0]{
    contactName,
    email,
    phone,
    seo
  }
`);

export const NAVIGATION_QUERY = defineQuery(/* groq */ `
  *[_id == "navigation"][0]{
    items[]{ ${linkFields} },
    primaryCta{ ${ctaFields} },
    secondaryCta{ ${ctaFields} }
  }
`);

export const FOOTER_QUERY = defineQuery(/* groq */ `
  *[_id == "footer"][0]{
    blurb,
    leagueNote,
    legalLinks[]{ ${linkFields} },
    columns[]{
      _key,
      title,
      links[]{ ${linkFields} }
    }
  }
`);

export const TOURNAMENT_MENU_QUERY = defineQuery(/* groq */ `
  *[_type == "page" && slug.current == "tournaments"][0]{
    "groups": listingTemplate.body[_type == "tournamentList"][0].groups[]{
      _key,
      group,
      title,
      points
    }
  }
`);

export const SITEMAP_QUERY = defineQuery(/* groq */ `
  {
    "home": *[_id == "homePage"][0]{
      _updatedAt,
      "noIndex": seo.noIndex == true
    },
    "pages": *[_type == "page" && defined(slug.current) && seo.noIndex != true]{
      "slug": slug.current,
      _updatedAt
    },
    "legal": *[_type == "legalPage" && defined(slug.current) && seo.noIndex != true]{
      "slug": slug.current,
      _updatedAt
    }
  }
`);

export const LEAGUE_SETTINGS_QUERY = defineQuery(/* groq */ `
  *[_id == "leagueSettings"][0]{
    seasonPhase,
    seasonStart,
    registrationClose,
    showTournamentPoints,
    membershipFee,
    leagueFee,
    sectionalsFee,
    stateFee
  }
`);

export const DISTRICTS_QUERY = defineQuery(/* groq */ `
  *[_type == "district"] | order(number asc){
    _id,
    number,
    name,
    "slug": slug.current,
    section,
    cities,
    intro,
    photo,
    sectionalSpots,
    population,
    hostClub->{
      _id,
      name,
      city,
      website
    }
  }
`);

export const HOST_CLUBS_QUERY = defineQuery(/* groq */ `
  *[_type == "hostClub"] | order(name asc){
    _id,
    name,
    city,
    website
  }
`);

export const TOURNAMENTS_QUERY = defineQuery(/* groq */ `
  *[_type == "tournament"] | order(starts asc, name asc){
    _id,
    name,
    "slug": slug.current,
    group,
    datesLabel,
    starts,
    ends,
    location,
    registrationUrl,
    hostClub->{
      _id,
      name,
      city
    }
  }
`);
