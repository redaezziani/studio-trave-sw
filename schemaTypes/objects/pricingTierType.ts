import { defineField, defineType } from 'sanity'
import { TagIcon } from '@sanity/icons'

export const pricingTierType = defineType({
  name: 'pricingTier',
  type: 'object',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'price',
      type: 'string',
      title: 'Price',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'groupInfo',
      type: 'string',
      title: 'Group Info',
      description: 'e.g. "/ Group 1-6 People"',
    }),
    defineField({
      name: 'inclusions',
      type: 'array',
      title: 'Inclusions',
      of: [{ type: 'string' }],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'addOnPrice',
      type: 'string',
      title: 'Add-On Price',
      description: 'Leave empty if the add-on is free for this tier. E.g. "+CHF 50"',
    }),
  ],
  preview: {
    select: { title: 'price' },
  },
})
