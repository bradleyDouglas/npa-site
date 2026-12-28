import {defineField, defineType} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'

export const link = defineType({
  name: 'link',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      type: 'string',
      options: {
        list: [
          {title: 'Page', value: 'internal'},
          {title: 'Path on this site', value: 'path'},
          {title: 'External URL', value: 'external'},
        ],
        layout: 'radio',
      },
      initialValue: 'path',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'internal',
      type: 'reference',
      to: [{type: 'homePage'}, {type: 'page'}, {type: 'legalPage'}],
      hidden: ({parent}) => parent?.kind !== 'internal',
    }),
    defineField({
      name: 'path',
      type: 'string',
      description: 'A path on this site, such as /league or /#about.',
      hidden: ({parent}) => parent?.kind !== 'path',
    }),
    defineField({
      name: 'href',
      type: 'url',
      title: 'URL',
      hidden: ({parent}) => parent?.kind !== 'external',
    }),
  ],
  preview: {
    select: {title: 'label', kind: 'kind', path: 'path', href: 'href'},
    prepare({title, kind, path, href}) {
      return {
        title: title || 'Untitled link',
        subtitle: kind === 'external' ? href : path || 'Page',
      }
    },
  },
})
