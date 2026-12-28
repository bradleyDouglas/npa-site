import {defineArrayMember, defineField, defineType} from 'sanity'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {sectionFields} from '../shared/section-fields'

export const tournamentList = defineType({
  name: 'tournamentList',
  title: 'Tournament list',
  type: 'object',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'heading',
      type: 'string',
    }),
    defineField({
      name: 'lead',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'groups',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'tournamentGroup',
          fields: [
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
              name: 'title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'about',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'points',
              type: 'number',
              description: 'First-place ranking points. Shown only when league settings say to show tournament points.',
              validation: (rule) => rule.integer().min(0),
            }),
          ],
          preview: {
            select: {title: 'title', group: 'group', points: 'points'},
            prepare({title, group, points}) {
              return {
                title: title || 'Tournament group',
                subtitle: [group, points != null ? `${points} points` : null].filter(Boolean).join(' · '),
              }
            },
          },
        }),
      ],
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {
        title: title || 'Tournament list',
        subtitle: 'Tournament list',
        media: CalendarIcon,
      }
    },
  },
})
