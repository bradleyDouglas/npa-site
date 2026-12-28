import {defineArrayMember, defineField, defineType} from 'sanity'
import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {sectionFields} from '../shared/section-fields'

export const cardGrid = defineType({
  name: 'cardGrid',
  title: 'Card grid',
  type: 'object',
  icon: ThLargeIcon,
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
          {title: 'Standard', value: 'standard'},
          {title: 'Featured', value: 'featured'},
          {title: 'Facts', value: 'facts'},
          {title: 'Rules', value: 'rules'},
          {title: 'Duties', value: 'duties'},
        ],
        layout: 'radio',
      },
      initialValue: 'standard',
    }),
    defineField({
      name: 'cards',
      type: 'array',
      of: [defineArrayMember({type: 'card'})],
      validation: (rule) => rule.min(1),
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading', look: 'look'},
    prepare({title, look}) {
      return {
        title: title || 'Card grid',
        subtitle: `Card grid · ${look || 'standard'}`,
        media: ThLargeIcon,
      }
    },
  },
})
