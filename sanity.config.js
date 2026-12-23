import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemas';

const singletonTypes = new Set(['siteSettings']);

export default defineConfig({
  name: 'default',
  title: 'Beat Gurus CMS Studio',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID || process.env.VITE_SANITY_PROJECT_ID || 'vttioos0',
  dataset: process.env.SANITY_STUDIO_DATASET || process.env.VITE_SANITY_DATASET || 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Beat Gurus Content')
          .items([
            S.listItem()
              .title('Site Settings & Global Text')
              .id('siteSettings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
              ),
            S.divider(),
            S.documentTypeListItem('show').title('Show Types & Formats'),
            S.documentTypeListItem('liveMoment').title('Live Moments (Gallery)'),
            S.documentTypeListItem('service').title('Services & Offerings'),
            S.documentTypeListItem('instrument').title('Instruments'),
            S.divider(),
            S.documentTypeListItem('testimonial').title('Testimonials & Reviews'),
            S.documentTypeListItem('milestone').title('Milestones & Achievements'),
            S.documentTypeListItem('faq').title('FAQs'),
          ]),
    }),
  ],

  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
});
