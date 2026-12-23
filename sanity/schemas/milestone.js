export default {
  name: 'milestone',
  title: 'Milestones & Achievements',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Milestone Title (e.g. Official Home Band for RCB)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'subtitle',
      title: 'Subtitle or Metric (e.g. 5 Consecutive Years)',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'tag',
      title: 'Category Tag (e.g. IPL & Sports, Press & Media)',
      type: 'string',
    },
    {
      name: 'image',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'size',
      title: 'Card Size',
      type: 'string',
      options: {
        list: [
          { title: 'Standard (1 Column)', value: 'small' },
          { title: 'Large Featured (2 Columns)', value: 'large' },
        ],
        layout: 'radio',
      },
      initialValue: 'small',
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
