import {defineArrayMember, defineField, defineType} from 'sanity'
import {TrendUpwardIcon} from '@sanity/icons/TrendUpward'
import {sectionFields} from '../shared/section-fields'

export const resultsBoard = defineType({
  name: 'resultsBoard',
  title: 'Results board',
  type: 'object',
  icon: TrendUpwardIcon,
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
      name: 'board',
      type: 'string',
      options: {
        list: [
          {title: 'Team standings', value: 'standings'},
          {title: 'Player rankings', value: 'rankings'},
        ],
        layout: 'radio',
      },
      initialValue: 'standings',
    }),
    defineField({
      name: 'preseasonNote',
      type: 'text',
      title: 'Preseason note',
      rows: 3,
    }),
    defineField({
      name: 'orderHeading',
      type: 'string',
      title: 'Order heading',
      hidden: ({parent}) => parent?.board === 'rankings',
    }),
    defineField({
      name: 'orderItems',
      type: 'array',
      title: 'Standings order',
      hidden: ({parent}) => parent?.board === 'rankings',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'standingsOrderItem',
          fields: [
            defineField({
              name: 'title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'text',
              type: 'string',
            }),
          ],
          preview: {
            select: {title: 'title', text: 'text'},
            prepare({title, text}) {
              return {title: title || 'Order item', subtitle: text}
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'asideHeading',
      type: 'string',
      title: 'Aside heading',
      hidden: ({parent}) => parent?.board !== 'rankings',
    }),
    defineField({
      name: 'asideLead',
      type: 'text',
      title: 'Aside lead',
      rows: 3,
      hidden: ({parent}) => parent?.board !== 'rankings',
    }),
    defineField({
      name: 'asideCtas',
      type: 'array',
      title: 'Aside buttons',
      of: [defineArrayMember({type: 'cta'})],
      hidden: ({parent}) => parent?.board !== 'rankings',
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading', board: 'board'},
    prepare({title, board}) {
      return {
        title: title || 'Results board',
        subtitle: `Results board · ${board || 'standings'}`,
        media: TrendUpwardIcon,
      }
    },
  },
})
