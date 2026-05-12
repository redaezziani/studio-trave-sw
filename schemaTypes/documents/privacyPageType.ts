import { defineField, defineType } from 'sanity'
import { LockIcon } from '@sanity/icons'

export const privacyPageType = defineType({
  name: 'privacyPage',
  type: 'document',
  title: 'Privacy Policy',
  icon: LockIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Page Title',
      initialValue: 'Privacy Policy',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'lastUpdated',
      type: 'date',
      title: 'Last Updated',
    }),
    defineField({
      name: 'body',
      type: 'array',
      title: 'Content',
      of: [{ type: 'block' }],
      validation: (r) => r.required(),
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Privacy Policy' }),
  },
})
