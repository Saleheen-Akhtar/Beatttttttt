export default {
  name: 'show',
  title: 'Show Types & Formats',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Show Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug (URL path)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Card Summary (Short)',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'longDescription',
      title: 'Full Event Description',
      type: 'text',
      rows: 6,
    },
    {
      name: 'image',
      title: 'Cover / Hero Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'mediaLink',
      title: 'Media / Press Kit Link (Google Drive, YouTube, etc.)',
      type: 'url',
    },
    {
      name: 'duration',
      title: 'Performance Duration (e.g. 45-90 minutes)',
      type: 'string',
    },
    {
      name: 'idealFor',
      title: 'Ideal For (e.g. Corporate Galas, Weddings)',
      type: 'string',
    },
    {
      name: 'formatLabel',
      title: 'Format Label',
      type: 'string',
      initialValue: 'Live immersive performance',
    },
    {
      name: 'highlights',
      title: 'Key Highlights',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'gallery',
      title: 'Event Gallery (Photos)',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
        },
      ],
    },
    {
      name: 'faqs',
      title: 'Show FAQs',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'showFaq',
          fields: [
            {
              name: 'question',
              title: 'Question',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'answer',
              title: 'Answer',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: { title: 'question', subtitle: 'answer' },
          },
        },
      ],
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
      subtitle: 'duration',
      media: 'image',
    },
  },
};
