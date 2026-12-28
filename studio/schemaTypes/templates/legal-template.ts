import {defineField, defineType} from 'sanity'

export const legalTemplate = defineType({
  name: 'legalTemplate',
  title: 'Legal template',
  type: 'object',
  fields: [
    defineField({
      name: 'body',
      type: 'richText',
    }),
  ],
})
