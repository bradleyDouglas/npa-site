import {defineField, defineType} from 'sanity'
import {LaunchIcon} from '@sanity/icons/Launch'

export const cta = defineType({
  name: 'cta',
  title: 'Call to action',
  type: 'object',
  icon: LaunchIcon,
  fields: [
    defineField({
      name: 'link',
      type: 'link',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'look',
      type: 'string',
      options: {
        list: [
          {title: 'Primary', value: 'primary'},
          {title: 'Secondary', value: 'secondary'},
          {title: 'Outline', value: 'outline'},
        ],
        layout: 'radio',
      },
      initialValue: 'primary',
    }),
  ],
  preview: {
    select: {title: 'link.label', look: 'look'},
    prepare({title, look}) {
      return {
        title: title || 'Call to action',
        subtitle: look === 'secondary' ? 'Secondary' : 'Primary',
      }
    },
  },
})
