import {defineField, defineType} from 'sanity'
import {ComposeIcon} from '@sanity/icons/Compose'
import {sectionFields} from '../shared/section-fields'

export const formBlock = defineType({
  name: 'formBlock',
  title: 'Form',
  type: 'object',
  icon: ComposeIcon,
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
      name: 'formId',
      type: 'string',
      title: 'Form',
      options: {
        list: [
          {title: 'Home', value: 'home'},
          {title: 'League', value: 'league'},
          {title: 'District', value: 'district'},
          {title: 'Join', value: 'join'},
          {title: 'Facility', value: 'facility'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading', formId: 'formId'},
    prepare({title, formId}) {
      return {
        title: title || 'Form',
        subtitle: `Form · ${formId || 'unset'}`,
        media: ComposeIcon,
      }
    },
  },
})
