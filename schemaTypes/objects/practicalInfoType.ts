import { defineField, defineType } from 'sanity'
import { InfoOutlineIcon } from '@sanity/icons'

export const practicalInfoType = defineType({
  name: 'practicalInfo',
  type: 'object',
  icon: InfoOutlineIcon,
  fields: [
    defineField({
      name: 'duration',
      type: 'string',
      title: 'Duration',
      placeholder: 'e.g. Full day (8-10 hours)',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'startingPoint',
      type: 'string',
      title: 'Starting Point',
      placeholder: 'e.g. Zurich or Lucerne (hotel pick-up included)',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'includes',
      type: 'text',
      title: 'What is Included',
      rows: 2,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'bestSeason',
      type: 'string',
      title: 'Best Season',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'note',
      type: 'text',
      title: 'Important Note',
      rows: 3,
    }),
  ],
})
