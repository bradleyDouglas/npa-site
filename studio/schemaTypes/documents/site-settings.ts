import {defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'contactName',
      type: 'string',
      title: 'Contact name',
      description: 'Leave as [NAME] until the NPA confirms the public contact.',
    }),
    defineField({
      name: 'email',
      type: 'string',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'phone',
      type: 'string',
      description: 'Leave as [PHONE] until the NPA confirms the public number.',
    }),
    defineField({
      name: 'seo',
      type: 'seo',
      title: 'Default SEO',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Site settings'}
    },
  },
})
