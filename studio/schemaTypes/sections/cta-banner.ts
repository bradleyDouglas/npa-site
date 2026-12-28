import {defineArrayMember, defineField, defineType} from 'sanity'
import {LaunchIcon} from '@sanity/icons/Launch'
import {sectionFields} from '../shared/section-fields'

export const ctaBanner = defineType({
  name: 'ctaBanner',
  title: 'Call to action banner',
  type: 'object',
  icon: LaunchIcon,
  fields: [
    defineField({
      name: 'heading',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'lead',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'ctas',
      type: 'array',
      title: 'Buttons',
      of: [defineArrayMember({type: 'cta'})],
    }),
    defineField({
      name: 'look',
      type: 'string',
      options: {
        list: [
          {title: 'Standard', value: 'standard'},
          {title: 'Feature', value: 'feature'},
        ],
        layout: 'radio',
      },
      initialValue: 'standard',
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading'},
    prepare({title}) {
      return {
        title: title || 'Call to action banner',
        subtitle: 'Call to action banner',
        media: LaunchIcon,
      }
    },
  },
})
