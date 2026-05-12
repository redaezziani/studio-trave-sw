import { defineField, defineType } from 'sanity'
import { ImageIcon } from '@sanity/icons'

export const photoSessionPageType = defineType({
  name: 'photoSessionPage',
  type: 'document',
  title: 'Photo Session Page',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Hero Title',
      initialValue: 'Swiss Photo Sessions',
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
    defineField({
      name: 'sectionQuote',
      type: 'text',
      title: 'Section Quote',
      description: 'Big italic quote shown below the hero (e.g. "Because the best souvenirs are the ones you can relive forever")',
      rows: 2,
    }),
    defineField({
      name: 'sectionIntro',
      type: 'text',
      title: 'Section Intro Text',
      description: 'Paragraph shown below the quote.',
      rows: 3,
    }),
    defineField({
      name: 'experienceImage',
      type: 'image',
      title: 'Photography Experience Image',
      description: 'Left-side image in the "Our Photography Experiences" section.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'experiences',
      type: 'array',
      title: 'Photography Experiences',
      description: 'List items shown in the "Our Photography Experiences" card (e.g. Zurich City Sessions).',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'title', type: 'string', title: 'Title' }),
          defineField({ name: 'description', type: 'text', title: 'Description', rows: 2 }),
        ],
        preview: { select: { title: 'title' } },
      }],
    }),
    defineField({
      name: 'benefits',
      type: 'array',
      title: 'Why Book With Us — Benefits',
      description: 'Cards shown in the "Why Book a Photography Session with Us?" grid.',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'title', type: 'string', title: 'Title' }),
          defineField({ name: 'description', type: 'text', title: 'Description', rows: 3 }),
        ],
        preview: { select: { title: 'title' } },
      }],
    }),
    defineField({
      name: 'gallery',
      type: 'array',
      title: 'Photo Gallery',
      of: [{
        type: 'image',
        options: { hotspot: true },
        fields: [defineField({ name: 'alt', type: 'string', title: 'Alt text' })],
      }],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Photo Session Page' }),
  },
})
