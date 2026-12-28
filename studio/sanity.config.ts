import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {presentationTool} from 'sanity/presentation'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import {resolve} from './presentation/resolve'

export default defineConfig({
  name: 'default',
  title: 'Nebraska Pickleball Association',

  projectId: 'px51anoq',
  dataset: 'production',

  plugins: [
    structureTool({structure}),
    presentationTool({
      resolve,
      previewUrl: {
        initial: process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:3001',
        previewMode: {
          enable: '/api/draft-mode/enable',
        },
      },
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    singletons: [
      {documentId: 'homePage', schemaType: 'homePage', title: 'Home'},
      {documentId: 'siteSettings', schemaType: 'siteSettings', title: 'Site settings'},
      {documentId: 'navigation', schemaType: 'navigation', title: 'Navigation'},
      {documentId: 'footer', schemaType: 'footer', title: 'Footer'},
      {documentId: 'leagueSettings', schemaType: 'leagueSettings', title: 'League settings'},
    ],
  },
})
