import {defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'

export const tournament = defineType({
  name: 'tournament',
  type: 'document',
  icon: CalendarIcon,
  fields: [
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
      name: 'group',
      type: 'string',
      options: {
        list: [
          {title: 'Majors', value: 'majors'},
          {title: 'Sectional tournaments', value: 'sectional'},
          {title: 'District tournaments', value: 'district'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'datesLabel',
      type: 'string',
      title: 'Dates as shown',
      description: 'How the dates read on the site, such as Feb 12-14. Leave empty when dates are not set.',
    }),
    defineField({
      name: 'starts',
      type: 'date',
    }),
    defineField({
      name: 'ends',
      type: 'date',
    }),
    defineField({
      name: 'location',
      type: 'string',
    }),
    defineField({
      name: 'hostClub',
      type: 'reference',
      to: [{type: 'hostClub'}],
    }),
    defineField({
      name: 'registrationUrl',
      type: 'url',
      title: 'Registration URL',
    }),
  ],
  preview: {
    select: {title: 'name', group: 'group', dates: 'datesLabel'},
    prepare({title, group, dates}) {
      return {
        title: title || 'Untitled tournament',
        subtitle: [group, dates].filter(Boolean).join(' · '),
      }
    },
  },
})
