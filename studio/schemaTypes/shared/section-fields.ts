import {defineField} from 'sanity'

export const sectionFields = [
  defineField({
    name: 'anchorId',
    type: 'string',
    title: 'Anchor',
    description: 'Optional in-page link target, such as about or faq.',
  }),
  defineField({
    name: 'tone',
    type: 'string',
    options: {
      list: [
        {title: 'Plain', value: 'plain'},
        {title: 'Cream', value: 'cream'},
        {title: 'Pale', value: 'pale'},
        {title: 'Charcoal', value: 'charcoal'},
        {title: 'Red', value: 'red'},
      ],
      layout: 'radio',
    },
    initialValue: 'plain',
  }),
  defineField({
    name: 'spacing',
    type: 'string',
    options: {
      list: [
        {title: 'Tight', value: 'tight'},
        {title: 'Normal', value: 'normal'},
        {title: 'Loose', value: 'loose'},
      ],
      layout: 'radio',
    },
    initialValue: 'normal',
  }),
]
