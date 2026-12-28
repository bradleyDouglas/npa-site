import {defineArrayMember, defineField, defineType} from 'sanity'

export const listingTemplate = defineType({
  name: 'listingTemplate',
  title: 'Listing template',
  type: 'object',
  fields: [
    defineField({
      name: 'hero',
      type: 'array',
      of: [defineArrayMember({type: 'hero'})],
      validation: (rule) => rule.max(1),
    }),
    defineField({
      name: 'body',
      type: 'array',
      of: [
        defineArrayMember({type: 'tournamentList'}),
        defineArrayMember({type: 'ctaBanner'}),
        defineArrayMember({type: 'richTextSection'}),
        defineArrayMember({type: 'faqList'}),
        defineArrayMember({type: 'inPageNav'}),
      ],
      options: {
        insertMenu: {
          views: [{name: 'list'}, {name: 'grid'}],
        },
      },
    }),
  ],
})
