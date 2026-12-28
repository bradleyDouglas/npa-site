import {defineArrayMember, defineField, defineType} from 'sanity'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {sectionFields} from '../shared/section-fields'

export const faqList = defineType({
  name: 'faqList',
  title: 'FAQ list',
  type: 'object',
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: 'heading',
      type: 'string',
    }),
    defineField({
      name: 'layout',
      type: 'string',
      options: {
        list: [
          {title: 'Stacked', value: 'stacked'},
          {title: 'Heading beside list', value: 'split'},
        ],
        layout: 'radio',
      },
      initialValue: 'stacked',
    }),
    defineField({
      name: 'faqs',
      type: 'array',
      title: 'FAQs',
      of: [defineArrayMember({type: 'reference', to: [{type: 'faq'}]})],
      validation: (rule) => rule.min(1),
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading', layout: 'layout'},
    prepare({title, layout}) {
      return {
        title: title || 'FAQ list',
        subtitle: `FAQ list · ${layout || 'stacked'}`,
        media: HelpCircleIcon,
      }
    },
  },
})
