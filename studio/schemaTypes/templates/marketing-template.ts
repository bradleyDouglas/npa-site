import {defineArrayMember, defineField, defineType} from 'sanity'

const marketingBody = [
  defineArrayMember({type: 'splitContent'}),
  defineArrayMember({type: 'cardGrid'}),
  defineArrayMember({type: 'ctaBanner'}),
  defineArrayMember({type: 'faqList'}),
  defineArrayMember({type: 'richTextSection'}),
  defineArrayMember({type: 'formBlock'}),
  defineArrayMember({type: 'districtFinder'}),
  defineArrayMember({type: 'districtDirectory'}),
  defineArrayMember({type: 'feeSummary'}),
  defineArrayMember({type: 'timeline'}),
  defineArrayMember({type: 'membershipOffer'}),
  defineArrayMember({type: 'inPageNav'}),
]

export const marketingTemplate = defineType({
  name: 'marketingTemplate',
  title: 'Marketing template',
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
      of: marketingBody,
      options: {
        insertMenu: {
          views: [{name: 'list'}, {name: 'grid'}],
        },
      },
    }),
  ],
})
