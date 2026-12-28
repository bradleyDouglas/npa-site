import {defineArrayMember, defineField, defineType} from 'sanity'
import {UlistIcon} from '@sanity/icons/Ulist'
import {sectionFields} from '../shared/section-fields'

export const inPageNav = defineType({
  name: 'inPageNav',
  title: 'In-page navigation',
  type: 'object',
  icon: UlistIcon,
  fields: [
    defineField({
      name: 'items',
      type: 'array',
      of: [defineArrayMember({type: 'navItem'})],
      validation: (rule) => rule.min(1),
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'items.0.label'},
    prepare({title}) {
      return {
        title: title || 'In-page navigation',
        subtitle: 'In-page navigation',
        media: UlistIcon,
      }
    },
  },
})
