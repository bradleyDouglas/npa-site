import {defineField, defineType} from 'sanity'

export const timelineItem = defineType({
  name: 'timelineItem',
  title: 'Timeline item',
  type: 'object',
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
      name: 'label',
      type: 'string',
      description: 'Optional date or step label.',
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'label'},
  },
})
