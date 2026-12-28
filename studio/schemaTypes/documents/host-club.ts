import {defineField, defineType} from 'sanity'
import {PinIcon} from '@sanity/icons/Pin'

export const hostClub = defineType({
  name: 'hostClub',
  title: 'Host club',
  type: 'document',
  icon: PinIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'city',
      type: 'string',
    }),
    defineField({
      name: 'website',
      type: 'url',
    }),
    defineField({
      name: 'photo',
      type: 'imageWithAlt',
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'city', media: 'photo'},
  },
})
