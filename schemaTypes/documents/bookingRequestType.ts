import { defineField, defineType } from 'sanity'
import { CalendarIcon } from '@sanity/icons'

export const bookingRequestType = defineType({
  name: 'bookingRequest',
  type: 'document',
  title: 'Booking Request',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'fullName',
      type: 'string',
      title: 'Full Name',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'email',
      type: 'string',
      title: 'Email',
      validation: (r) => r.required().email(),
    }),
    defineField({
      name: 'phone',
      type: 'string',
      title: 'Phone / WhatsApp',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'numberOfPeople',
      type: 'number',
      title: 'Number of People',
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'message',
      type: 'text',
      title: 'Optional Message',
      rows: 4,
    }),
    defineField({
      name: 'user',
      type: 'reference',
      title: 'Linked Account',
      to: [{ type: 'siteUser' }],
      description: 'Automatically set when the client is logged in.',
    }),
    defineField({
      name: 'plan',
      type: 'string',
      title: 'Selected Plan',
      options: {
        list: [
          { title: 'Standard', value: 'standard' },
          { title: 'VIP',      value: 'vip'      },
          { title: 'Luxury',   value: 'luxury'   },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'tour',
      type: 'reference',
      title: 'Tour',
      to: [{ type: 'tour' }],
    }),
    defineField({
      name: 'status',
      type: 'string',
      title: 'Status',
      options: {
        list: [
          { title: 'New', value: 'new' },
          { title: 'Contacted', value: 'contacted' },
          { title: 'Confirmed', value: 'confirmed' },
          { title: 'Cancelled', value: 'cancelled' },
        ],
        layout: 'radio',
      },
      initialValue: 'new',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'tripDate',
      type: 'date',
      title: 'Trip Date',
      description: 'The date the tour takes place. Set this so the client can leave a review afterwards.',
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
      title: 'fullName',
      tour: 'tour.title',
      status: 'status',
      date: 'createdAt',
    },
    prepare({ title, tour, status, date }) {
      const d = date ? new Date(date).toLocaleDateString() : ''
      return {
        title,
        subtitle: `${tour ?? 'No tour'} · ${status} · ${d}`,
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
