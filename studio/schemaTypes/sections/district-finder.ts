import {defineField, defineType} from 'sanity'
import {EarthGlobeIcon} from '@sanity/icons/EarthGlobe'
import {sectionFields} from '../shared/section-fields'

export const districtFinder = defineType({
  name: 'districtFinder',
  title: 'District finder',
  type: 'object',
  icon: EarthGlobeIcon,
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
      name: 'layout',
      type: 'string',
      options: {
        list: [
          {title: 'Compact', value: 'compact'},
          {title: 'Full', value: 'full'},
        ],
        layout: 'radio',
      },
      initialValue: 'compact',
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading', layout: 'layout'},
    prepare({title, layout}) {
      return {
        title: title || 'District finder',
        subtitle: `District finder · ${layout || 'compact'}`,
        media: EarthGlobeIcon,
      }
    },
  },
})
