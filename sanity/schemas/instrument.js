export default {
  name: 'instrument',
  title: 'Instruments',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Instrument Name (e.g. Djembe)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category Badge (short label)',
      type: 'string',
      options: {
        list: [
          { title: 'Percussion', value: 'Percussion' },
          { title: 'Wind', value: 'Wind' },
          { title: 'Acoustic', value: 'Acoustic' },
          { title: 'Strings', value: 'Strings' },
          { title: 'Other', value: 'Other' },
        ],
      },
      initialValue: 'Percussion',
    },
    {
      name: 'subtitle',
      title: 'Short Subtitle / Hook',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'origin',
      title: 'Cultural Origin (e.g. West Africa, Australia)',
      type: 'string',
    },
    {
      name: 'role',
      title: 'Role in Performance (e.g. Primary Rhythm Anchor)',
      type: 'string',
    },
    {
      name: 'desc',
      title: 'Full Description',
      type: 'text',
      rows: 4,
    },
    {
      name: 'image',
      title: 'Instrument Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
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
      subtitle: 'category',
      media: 'image',
    },
  },
};
