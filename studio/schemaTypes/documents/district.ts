import {defineField, defineType} from 'sanity'
import {MarkerIcon} from '@sanity/icons/Marker'

export const district = defineType({
  name: 'district',
  type: 'document',
  icon: MarkerIcon,
  fields: [
    defineField({
      name: 'number',
      type: 'number',
      description: 'District number from 1 to 21, matching the map.',
      validation: (rule) => rule.required().integer().min(1).max(21),
    }),
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'name'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'section',
      type: 'string',
      options: {
        list: [
          {title: 'Northeast', value: 'Northeast'},
          {title: 'Southeast', value: 'Southeast'},
          {title: 'Central', value: 'Central'},
          {title: 'West', value: 'West'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cities',
      type: 'string',
      description: 'Cities shown with the district, as they appear on the site.',
    }),
    defineField({
      name: 'intro',
      type: 'richText',
    }),
    defineField({
      name: 'photo',
      type: 'imageWithAlt',
    }),
    defineField({
      name: 'hostClub',
      type: 'reference',
      to: [{type: 'hostClub'}],
    }),
    defineField({
      name: 'sectionalSpots',
      type: 'number',
      title: 'Sectional spots',
      description: 'Used until the app feed supplies this number.',
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: 'population',
      type: 'number',
      description: 'U.S. Census Bureau 2024 estimate, shown on the Districts page.',
      validation: (rule) => rule.integer().min(0),
    }),
  ],
  orderings: [
    {
      title: 'District number',
      name: 'numberAsc',
      by: [{field: 'number', direction: 'asc'}],
    },
  ],
  preview: {
    select: {title: 'name', number: 'number', section: 'section', media: 'photo'},
    prepare({title, number, section, media}) {
      return {
        title: title || 'Untitled district',
        subtitle: [number ? `District ${number}` : null, section].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
