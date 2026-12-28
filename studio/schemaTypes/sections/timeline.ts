import {defineArrayMember, defineField, defineType} from 'sanity'
import {OlistIcon} from '@sanity/icons/Olist'
import {sectionFields} from '../shared/section-fields'

export const timeline = defineType({
  name: 'timeline',
  type: 'object',
  icon: OlistIcon,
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
      name: 'look',
      type: 'string',
      options: {
        list: [
          {title: 'Path cards', value: 'path'},
          {title: 'Numbered steps', value: 'steps'},
        ],
        layout: 'radio',
      },
      initialValue: 'path',
    }),
    defineField({
      name: 'items',
      type: 'array',
      of: [defineArrayMember({type: 'timelineItem'})],
      validation: (rule) => rule.min(1),
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading', look: 'look'},
    prepare({title, look}) {
      return {
        title: title || 'Timeline',
        subtitle: `Timeline · ${look || 'path'}`,
        media: OlistIcon,
      }
    },
  },
})
