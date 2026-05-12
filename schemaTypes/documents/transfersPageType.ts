import { defineField, defineType } from 'sanity'
import { TransferIcon } from '@sanity/icons'

export const transfersPageType = defineType({
  name: 'transfersPage',
  type: 'document',
  title: 'Transfers Page',
  icon: TransferIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Hero Title',
      initialValue: 'Private Transfers',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'subtitle',
      type: 'text',
      title: 'Hero Subtitle',
      rows: 2,
    }),
    defineField({
      name: 'heroImage',
      type: 'image',
      title: 'Hero Image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'body',
      type: 'array',
      title: 'Page Content',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', type: 'string', title: 'Alt text' }),
            defineField({ name: 'caption', type: 'string', title: 'Caption' }),
          ],
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Transfers Page' }),
  },
})
