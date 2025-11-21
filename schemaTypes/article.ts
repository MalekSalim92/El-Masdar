import {defineField, defineType} from 'sanity'

export const articleType = defineType({
  name: 'article',
  title: 'Article',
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
      options: {
        source: 'title.fr', // default language for URL
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{type: 'category'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'object',
      fields: [
        defineField({
          name: 'fr',
          type: 'array',
          of: [{type: 'block'}],
          title: 'French Body',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'ar',
          type: 'array',
          of: [{type: 'block'}],
          title: 'Arabic Body',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
  ],
})
