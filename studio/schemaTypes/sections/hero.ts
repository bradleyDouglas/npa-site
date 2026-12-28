import {defineArrayMember, defineField, defineType} from 'sanity'
import {InsertAboveIcon} from '@sanity/icons/InsertAbove'
import {sectionFields} from '../shared/section-fields'

export const hero = defineType({
  name: 'hero',
  type: 'object',
  icon: InsertAboveIcon,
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
      name: 'layout',
      type: 'string',
      options: {
        list: [
          {title: 'Centered', value: 'centered'},
          {title: 'Split', value: 'split'},
          {title: 'Banner', value: 'banner'},
        ],
        layout: 'radio',
      },
      initialValue: 'centered',
    }),
    defineField({
      name: 'image',
      type: 'imageWithAlt',
      hidden: ({parent}) => parent?.layout === 'centered',
    }),
    defineField({
      name: 'widget',
      type: 'string',
      options: {
        list: [
          {title: 'None', value: 'none'},
          {title: 'Scorecard', value: 'scorecard'},
          {title: 'District map', value: 'map'},
          {title: 'Court calculator', value: 'courtCalculator'},
          {title: 'Join form', value: 'joinForm'},
          {title: 'Next tournament', value: 'nextTournament'},
          {title: 'Results tabs', value: 'resultsTabs'},
        ],
        layout: 'radio',
      },
      initialValue: 'none',
    }),
    defineField({
      name: 'ctas',
      type: 'array',
      title: 'Buttons',
      of: [defineArrayMember({type: 'cta'})],
      validation: (rule) => rule.max(2),
    }),
    ...sectionFields,
  ],
  preview: {
    select: {title: 'heading', layout: 'layout', media: 'image'},
    prepare({title, layout, media}) {
      return {
        title: title || 'Untitled hero',
        subtitle: `Hero · ${layout || 'centered'}`,
        media: media ?? InsertAboveIcon,
      }
    },
  },
})
