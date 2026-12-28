import {defineArrayMember, defineField, defineType} from 'sanity'
import {BlockContentIcon} from '@sanity/icons/BlockContent'

export const footer = defineType({
  name: 'footer',
  type: 'document',
  icon: BlockContentIcon,
  fields: [
    defineField({
      name: 'blurb',
      type: 'string',
    }),
    defineField({
      name: 'columns',
      type: 'array',
      of: [defineArrayMember({type: 'footerColumn'})],
    }),
    defineField({
      name: 'legalLinks',
      type: 'array',
      title: 'Legal links',
      of: [defineArrayMember({type: 'link'})],
    }),
    defineField({
      name: 'leagueNote',
      type: 'string',
      title: 'League note',
      description: 'Keep Nebraska Team Pickleball distinct from the NPA.',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Footer'}
    },
  },
})
