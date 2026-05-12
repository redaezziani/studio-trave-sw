import { defineField, defineType } from 'sanity'
import { EarthGlobeIcon } from '@sanity/icons'

export const tourType = defineType({
  name: 'tour',
  type: 'document',
  title: 'Tour',
  icon: EarthGlobeIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Tour Title',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'status',
      type: 'string',
      title: 'Status',
      options: {
        list: [
          { title: 'Active', value: 'active' },
          { title: 'Hidden', value: 'hidden' },
        ],
        layout: 'radio',
      },
      initialValue: 'active',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      title: 'Description',
      rows: 6,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'coverImage',
      type: 'image',
      title: 'Cover Image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          validation: (r) => r.required(),
        }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'gallery',
      type: 'array',
      title: 'Gallery',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              type: 'string',
              title: 'Alt Text',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'pricing',
      type: 'object',
      title: 'Pricing',
      fields: [
        defineField({
          name: 'standard',
          type: 'pricingTier',
          title: 'Standard',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'vip',
          type: 'pricingTier',
          title: 'VIP',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'luxury',
          type: 'pricingTier',
          title: 'Luxury',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'optionalAddOn',
          type: 'object',
          title: 'Optional Add-On',
          fields: [
            defineField({ name: 'title', type: 'string', title: 'Title' }),
            defineField({ name: 'description', type: 'text', title: 'Description', rows: 3 }),
          ],
        }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'timeline',
      type: 'array',
      title: 'Tour Timeline',
      of: [{ type: 'timelineStop' }],
    }),
    defineField({
      name: 'practicalInfo',
      type: 'practicalInfo',
      title: 'Practical Information',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'coverImage',
      status: 'status',
    },
    prepare({ title, media, status }) {
      return {
        title,
        subtitle: status === 'hidden' ? 'Hidden' : 'Active',
        media,
      }
    },
  },
  orderings: [
    {
      title: 'Title A–Z',
      name: 'titleAsc',
      by: [{ field: 'title', direction: 'asc' }],
    },
  ],
})
