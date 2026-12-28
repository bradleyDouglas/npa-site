import {defineField, defineType} from 'sanity'
import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {sectionFields} from '../shared/section-fields'

export const richTextSection = defineType({
  name: 'richTextSection',
  title: 'Rich text',
  type: 'object',
  icon: BlockContentIcon,
  fields: [
    defineField({
      name: 'heading',
      type: 'string',
    }),
    defineField({
      name: 'body',
      type: 'richText',
      validation: (rule) => rule.required(),
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {
        title: title || 'Rich text',
        subtitle: 'Rich text',
        media: BlockContentIcon,
      }
    },
  },
})
