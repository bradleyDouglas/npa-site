// The 21 districts in map order. District 1 is first.
export type Section = 'Northeast' | 'Southeast' | 'Central' | 'West';
export const sectionColor: Record<Section, string> = {
  Northeast: '#B3122E',
  Southeast: '#1F5FA6',
  Central: '#D9A21B',
  West: '#2F7D55',
};
export const sections: Section[] = ['Northeast', 'Southeast', 'Central', 'West'];
export const districts: { name: string; section: Section; cities: string }[] = [
  { name: 'Omaha North', section: 'Northeast', cities: 'Omaha, Fremont, Blair' },
  { name: 'Omaha South', section: 'Northeast', cities: 'Omaha, Papillion, Bellevue, Gretna' },
  { name: 'Norfolk', section: 'Northeast', cities: 'Norfolk, Wayne' },
  { name: 'South Sioux City', section: 'Northeast', cities: 'South Sioux City' },
  { name: 'Lincoln North', section: 'Southeast', cities: 'Lincoln' },
  { name: 'Lincoln South', section: 'Southeast', cities: 'Lincoln, Seward' },
  { name: 'York', section: 'Southeast', cities: 'York, Aurora' },
  { name: 'Beatrice-Crete', section: 'Southeast', cities: 'Beatrice, Crete' },
  { name: 'Nebraska City-Falls City', section: 'Southeast', cities: 'Plattsmouth, Nebraska City, Auburn, Falls City' },
  { name: 'Columbus', section: 'Central', cities: 'Columbus' },
  { name: 'Grand Island', section: 'Central', cities: 'Grand Island' },
  { name: 'Hastings', section: 'Central', cities: 'Hastings' },
  { name: 'Kearney', section: 'Central', cities: 'Kearney, Holdrege' },
  { name: 'Lexington', section: 'Central', cities: 'Lexington' },
  { name: 'Loup Valley', section: 'Central', cities: 'Broken Bow, Ord' },
  { name: 'North Platte', section: 'West', cities: 'North Platte, Ogallala' },
  { name: 'McCook', section: 'West', cities: 'McCook' },
  { name: 'Sandhills', section: 'West', cities: "Valentine, O'Neill" },
  { name: 'Scottsbluff', section: 'West', cities: 'Scottsbluff, Gering' },
  { name: 'Sidney-Kimball', section: 'West', cities: 'Sidney, Kimball' },
  { name: 'Alliance-Chadron', section: 'West', cities: 'Alliance, Chadron' },
];
