import { defineField, defineType } from 'sanity'
import { EditIcon } from '@sanity/icons'

export const designTourPageType = defineType({
  name: 'designTourPage',
  type: 'document',
  title: 'Design Your Tour Page',
  icon: EditIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Hero Title',
      initialValue: 'Design Your Tour',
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
      of: [{ type: 'block' }],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Design Your Tour Page' }),
  },
})
