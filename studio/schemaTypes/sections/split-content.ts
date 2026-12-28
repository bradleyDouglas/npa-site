import {defineArrayMember, defineField, defineType} from 'sanity'
import {SplitHorizontalIcon} from '@sanity/icons/SplitHorizontal'
import {sectionFields} from '../shared/section-fields'

export const splitContent = defineType({
  name: 'splitContent',
  title: 'Split content',
  type: 'object',
  icon: SplitHorizontalIcon,
  fields: [
    defineField({
      name: 'eyebrow',
      type: 'string',
      description: 'Optional short label above the heading.',
    }),
    defineField({
      name: 'heading',
      type: 'string',
    }),
    defineField({
      name: 'body',
      type: 'richText',
    }),
    defineField({
      name: 'mediaSide',
      type: 'string',
      title: 'Media side',
      options: {
        list: [
          {title: 'Left', value: 'left'},
          {title: 'Right', value: 'right'},
        ],
        layout: 'radio',
      },
      initialValue: 'right',
    }),
    defineField({
      name: 'media',
      type: 'string',
      options: {
        list: [
          {title: 'Image', value: 'image'},
          {title: 'District map', value: 'map'},
          {title: 'Widget', value: 'widget'},
        ],
        layout: 'radio',
      },
      initialValue: 'image',
    }),
    defineField({
      name: 'image',
      type: 'imageWithAlt',
      hidden: ({parent}) => parent?.media !== 'image',
    }),
    defineField({
      name: 'widget',
      type: 'string',
      options: {
        list: [
          {title: 'Scorecard', value: 'scorecard'},
          {title: 'Match night', value: 'matchNight'},
          {title: 'Season dates', value: 'seasonDates'},
          {title: 'Division finder', value: 'divisionFinder'},
          {title: 'Rating scale', value: 'ratingScale'},
          {title: 'Standings order', value: 'standingsOrder'},
          {title: 'Court sheet', value: 'courtSheet'},
          {title: 'Season calendar', value: 'seasonCalendar'},
        ],
      },
      hidden: ({parent}) => parent?.media !== 'widget',
    }),
    defineField({
      name: 'ctas',
      type: 'array',
      title: 'Buttons',
      of: [defineArrayMember({type: 'cta'})],
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading', mediaSide: 'mediaSide', media: 'image'},
    prepare({title, mediaSide, media}) {
      return {
        title: title || 'Split content',
        subtitle: `Split content · media ${mediaSide || 'right'}`,
        media: media ?? SplitHorizontalIcon,
      }
    },
  },
})
