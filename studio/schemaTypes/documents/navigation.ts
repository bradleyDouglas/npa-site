import {defineArrayMember, defineField, defineType} from 'sanity'
import {MenuIcon} from '@sanity/icons/Menu'

export const navigation = defineType({
  name: 'navigation',
  type: 'document',
  icon: MenuIcon,
  fields: [
    defineField({
      name: 'items',
      type: 'array',
      of: [defineArrayMember({type: 'link'})],
    }),
    defineField({
      name: 'primaryCta',
      type: 'cta',
      title: 'Primary button',
      description: 'Site-wide button. The label should stay Join the NPA.',
    }),
    defineField({
      name: 'secondaryCta',
      type: 'cta',
      title: 'Secondary button',
      description: 'Site-wide button. The label should stay Partner with us.',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Navigation'}
    },
  },
})
