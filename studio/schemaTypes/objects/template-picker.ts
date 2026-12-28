import {defineType} from 'sanity'

export const templatePicker = defineType({
  name: 'templatePicker',
  title: 'Template',
  type: 'string',
  options: {
    list: [
      {title: 'Marketing', value: 'marketing'},
      {title: 'Listing', value: 'listing'},
      {title: 'Data', value: 'data'},
    ],
    layout: 'radio',
  },
  initialValue: 'marketing',
})
