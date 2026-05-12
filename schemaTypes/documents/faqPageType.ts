import { defineField, defineType } from 'sanity'
import { HelpCircleIcon } from '@sanity/icons'

export const faqPageType = defineType({
  name: 'faqPage',
  type: 'document',
  title: 'FAQ Page',
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Page Title',
      initialValue: 'Frequently Asked Questions',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'subtitle',
      type: 'text',
      title: 'Subtitle',
      rows: 2,
    }),
    defineField({
      name: 'items',
      type: 'array',
      title: 'FAQ Items',
      of: [
        {
          type: 'object',
          name: 'faqItem',
          title: 'FAQ Item',
          fields: [
            defineField({
              name: 'question',
              type: 'string',
              title: 'Question',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'answer',
              type: 'text',
              title: 'Answer',
              rows: 4,
              validation: (r) => r.required(),
            }),
          ],
          preview: {
            select: { title: 'question' },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'FAQ Page' }),
  },
})
