import {defineField, defineType} from 'sanity'
import {ThLargeIcon} from '@sanity/icons/ThLarge'

export const card = defineType({
  name: 'card',
  type: 'object',
  icon: ThLargeIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'text',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'link',
      type: 'link',
    }),
    defineField({
      name: 'comingSoon',
      type: 'boolean',
      title: 'Coming soon',
      initialValue: false,
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'text'},
  },
})
