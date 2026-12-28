import 'server-only';
import { createClient } from 'next-sanity';
import { apiVersion, assertSanityEnv } from '@/sanity/env';

const { projectId, dataset } = assertSanityEnv();

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published',
  stega: {
    studioUrl: process.env.SANITY_STUDIO_URL ?? 'http://localhost:3333',
  },
});
