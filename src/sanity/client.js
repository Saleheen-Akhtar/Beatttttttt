import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || '';
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || '2024-03-01';

export const isSanityConfigured = Boolean(projectId && projectId.trim() !== '');

// Highly optimized client using Sanity's Edge CDN for cached sub-50ms responses
export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: 'published',
    })
  : null;

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

/**
 * Optimized image URL generator for Sanity image objects
 * @param {any} source - Sanity image object or reference
 * @returns Image URL builder instance
 */
export const urlFor = (source) => {
  if (!builder || !source) return null;
  return builder.image(source).auto('format').quality(82);
};

/**
 * Optimize any Sanity image object OR raw cdn.sanity.io URL into a resized WebP/AVIF URL.
 * Non-Sanity URLs and local asset paths pass through unchanged.
 */
export const optimizeSanityImage = (source, { width = 1200, quality = 82 } = {}) => {
  if (!source) return '';

  if (typeof source === 'string') {
    if (source.includes('cdn.sanity.io/images/')) {
      try {
        const parsed = new URL(source);
        if (!parsed.searchParams.has('auto')) parsed.searchParams.set('auto', 'format');
        if (!parsed.searchParams.has('fit')) parsed.searchParams.set('fit', 'max');
        if (width && !parsed.searchParams.has('w')) parsed.searchParams.set('w', String(width));
        if (quality && !parsed.searchParams.has('q')) parsed.searchParams.set('q', String(quality));
        return parsed.toString();
      } catch {
        return source;
      }
    }
    return source;
  }

  try {
    const img = urlFor(source);
    if (!img) return '';
    return img.width(width).fit('max').quality(quality).url();
  } catch {
    return '';
  }
};
