import { defineField, defineType } from 'sanity'
import { CaseIcon } from '@sanity/icons'

export const fleetVehicleType = defineType({
  name: 'fleetVehicle',
  type: 'document',
  title: 'Fleet Vehicle',
  icon: CaseIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      title: 'Vehicle Name',
      description: 'e.g. Mercedes-Benz V-Class',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      type: 'string',
      title: 'Category',
      options: {
        list: [
          { title: 'Sedan', value: 'sedan' },
          { title: 'Van / MPV', value: 'van' },
          { title: 'Minibus', value: 'minibus' },
          { title: 'Luxury', value: 'luxury' },
        ],
        layout: 'radio',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'capacity',
      type: 'number',
      title: 'Passenger Capacity',
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'image',
      type: 'image',
      title: 'Vehicle Image',
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      title: 'Description',
      rows: 3,
    }),
    defineField({
      name: 'features',
      type: 'array',
      title: 'Features',
      description: 'e.g. WiFi, Leather seats, Air conditioning',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'order',
      type: 'number',
      title: 'Display Order',
      description: 'Lower numbers appear first.',
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'category', media: 'image' },
  },
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
})
