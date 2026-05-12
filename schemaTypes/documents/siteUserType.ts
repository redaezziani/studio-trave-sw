import { defineField, defineType } from 'sanity'
import { UserIcon } from '@sanity/icons'

export const siteUserType = defineType({
  name: 'siteUser',
  type: 'document',
  title: 'Site User',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'name',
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
      name: 'hashedPassword',
      type: 'string',
      title: 'Hashed Password',
      hidden: true,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'role',
      type: 'string',
      title: 'Role',
      options: {
        list: [
          { title: 'User', value: 'user' },
          { title: 'Admin', value: 'admin' },
        ],
        layout: 'radio',
      },
      initialValue: 'user',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'createdAt',
      type: 'datetime',
      title: 'Registered At',
      initialValue: () => new Date().toISOString(),
      readOnly: true,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'email',
      role: 'role',
    },
    prepare({ title, subtitle, role }) {
      return { title, subtitle: `${subtitle} · ${role}` }
    },
  },
})
