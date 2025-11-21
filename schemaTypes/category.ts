import {defineField, defineType} from 'sanity'

export const categoryType = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'object',
      fields: [
        defineField({
          name: 'fr',
          type: 'string',
          title: 'French Title',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'ar',
          type: 'string',
          title: 'Arabic Title',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title.fr'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'object',
      fields: [
        defineField({name: 'fr', type: 'text', title: 'French Description'}),
        defineField({name: 'ar', type: 'text', title: 'Arabic Description'}),
      ],
    }),
  ],
})
