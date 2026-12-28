import {defineField, defineType} from 'sanity'
import {SearchIcon} from '@sanity/icons/Search'

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  icon: SearchIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description: 'Overrides the page title when set.',
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'image',
      type: 'imageWithAlt',
      description: 'Social sharing image. 1200 by 630 pixels is a good size.',
    }),
    defineField({
      name: 'noIndex',
      type: 'boolean',
      title: 'Hide from search engines',
      initialValue: false,
    }),
  ],
})
