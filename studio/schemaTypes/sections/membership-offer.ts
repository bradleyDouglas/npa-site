import {defineArrayMember, defineField, defineType} from 'sanity'
import {StarIcon} from '@sanity/icons/Star'
import {sectionFields} from '../shared/section-fields'

export const membershipOffer = defineType({
  name: 'membershipOffer',
  title: 'Membership offer',
  type: 'object',
  icon: StarIcon,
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
          {title: 'Prices', value: 'prices'},
          {title: 'Benefits', value: 'benefits'},
        ],
        layout: 'radio',
      },
      initialValue: 'prices',
    }),
    defineField({
      name: 'cards',
      type: 'array',
      of: [defineArrayMember({type: 'card'})],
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
    select: {title: 'heading', look: 'look'},
    prepare({title, look}) {
      return {
        title: title || 'Membership offer',
        subtitle: `Membership offer · ${look || 'prices'}`,
        media: StarIcon,
      }
    },
  },
})
