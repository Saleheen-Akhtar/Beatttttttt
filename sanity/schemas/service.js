export default {
  name: 'service',
  title: 'Services & Offerings',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Service Title (e.g. Corporate Event)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'tag',
      title: 'Category Tag (e.g. Events, Ceremonies, Education)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'image',
      title: 'Featured Photo (optional)',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 10,
    },
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'tag',
      media: 'image',
    },
  },
};
