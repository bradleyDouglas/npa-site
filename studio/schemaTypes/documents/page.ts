import {defineField, defineType} from 'sanity'
import {DocumentIcon} from '@sanity/icons/Document'

export const page = defineType({
  name: 'page',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'content',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'template',
      type: 'templatePicker',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'marketingTemplate',
      type: 'marketingTemplate',
      title: 'Marketing template',
      group: 'content',
      hidden: ({parent}) => parent?.template !== 'marketing',
    }),
    defineField({
      name: 'listingTemplate',
      type: 'listingTemplate',
      title: 'Listing template',
      group: 'content',
      hidden: ({parent}) => parent?.template !== 'listing',
    }),
    defineField({
      name: 'dataTemplate',
      type: 'dataTemplate',
      title: 'Data template',
      group: 'content',
      hidden: ({parent}) => parent?.template !== 'data',
    }),
    defineField({
      name: 'seo',
      type: 'seo',
      title: 'SEO',
      group: 'seo',
    }),
  ],
  preview: {
    select: {title: 'title', slug: 'slug.current', template: 'template'},
    prepare({title, slug, template}) {
      return {
        title: title || 'Untitled page',
        subtitle: [slug ? `/${slug}` : 'No slug', template].filter(Boolean).join(' · '),
      }
    },
  },
})
