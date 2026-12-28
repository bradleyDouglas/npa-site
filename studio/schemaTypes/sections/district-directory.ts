import {defineField, defineType} from 'sanity'
import {MarkerIcon} from '@sanity/icons/Marker'
import {sectionFields} from '../shared/section-fields'

export const districtDirectory = defineType({
  name: 'districtDirectory',
  title: 'District directory',
  type: 'object',
  icon: MarkerIcon,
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
          {title: 'Compact', value: 'compact'},
          {title: 'Tables', value: 'tables'},
        ],
        layout: 'radio',
      },
      initialValue: 'compact',
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading', look: 'look'},
    prepare({title, look}) {
      return {
        title: title || 'District directory',
        subtitle: `District directory · ${look || 'compact'}`,
        media: MarkerIcon,
      }
    },
  },
})
