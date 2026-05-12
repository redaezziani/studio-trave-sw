import { defineField, defineType } from 'sanity'
import { StarFilledIcon } from '@sanity/icons'

export const reviewType = defineType({
  name: 'review',
  type: 'document',
  title: 'Review',
  icon: StarFilledIcon,
  fields: [
    defineField({
      name: 'booking',
      type: 'reference',
      title: 'Booking',
      to: [{ type: 'bookingRequest' }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'tour',
      type: 'reference',
      title: 'Tour',
      to: [{ type: 'tour' }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'user',
      type: 'reference',
      title: 'User',
      to: [{ type: 'siteUser' }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'rating',
      type: 'number',
      title: 'Rating (1–5)',
      validation: (r) => r.required().min(1).max(5).integer(),
    }),
    defineField({
      name: 'comment',
      type: 'text',
      title: 'Comment',
      rows: 4,
    }),
    defineField({
      name: 'status',
      type: 'string',
      title: 'Status',
      options: {
        list: [
          { title: 'Visible', value: 'visible' },
          { title: 'Hidden', value: 'hidden' },
        ],
        layout: 'radio',
      },
      initialValue: 'visible',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'createdAt',
      type: 'datetime',
      title: 'Submitted At',
      initialValue: () => new Date().toISOString(),
      readOnly: true,
    }),
  ],
  preview: {
    select: {
      tourTitle: 'tour.title',
      userName: 'user.name',
      rating: 'rating',
      status: 'status',
    },
    prepare({ tourTitle, userName, rating, status }) {
      const stars = '★'.repeat(rating ?? 0) + '☆'.repeat(5 - (rating ?? 0))
      return {
        title: `${tourTitle ?? 'Unknown tour'} — ${stars}`,
        subtitle: `${userName ?? 'Unknown user'} · ${status}`,
      }
    },
  },
  orderings: [
    {
      title: 'Newest First',
      name: 'createdAtDesc',
      by: [{ field: 'createdAt', direction: 'desc' }],
    },
  ],
})
