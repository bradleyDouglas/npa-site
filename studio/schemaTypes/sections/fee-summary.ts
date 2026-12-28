import {defineField, defineType} from 'sanity'
import {CreditCardIcon} from '@sanity/icons/CreditCard'
import {sectionFields} from '../shared/section-fields'

export const feeSummary = defineType({
  name: 'feeSummary',
  title: 'Fee summary',
  type: 'object',
  icon: CreditCardIcon,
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
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {
        title: title || 'Fee summary',
        subtitle: 'Fee summary',
        media: CreditCardIcon,
      }
    },
  },
})
