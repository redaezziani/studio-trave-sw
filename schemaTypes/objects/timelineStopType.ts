import { defineField, defineType } from 'sanity'
import { PinFilledIcon } from '@sanity/icons'

export const timelineStopType = defineType({
  name: 'timelineStop',
  type: 'object',
  icon: PinFilledIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Stop Title',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      title: 'Description',
      rows: 3,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'side',
      type: 'string',
      title: 'Timeline Side',
      options: {
        list: [
          { title: 'Left', value: 'left' },
          { title: 'Right', value: 'right' },
        ],
        layout: 'radio',
      },
      initialValue: 'left',
      validation: (r) => r.required(),
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'description' },
  },
})
