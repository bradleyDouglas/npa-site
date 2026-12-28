import { defineEnableDraftMode } from 'next-sanity/draft-mode';
import { client } from '@/sanity/lib/client';

const token = process.env.SANITY_API_READ_TOKEN;

export const { GET } = token
  ? defineEnableDraftMode({
      client: client.withConfig({ token }),
    })
  : {
      GET: async () => new Response('SANITY_API_READ_TOKEN is required for preview', { status: 500 }),
    };
