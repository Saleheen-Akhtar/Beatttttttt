import { sanityClient, isSanityConfigured, urlFor, optimizeSanityImage } from './client';
import {
  SHOWS_QUERY,
  TESTIMONIALS_QUERY,
  MILESTONES_QUERY,
  INSTRUMENTS_QUERY,
  LIVE_MOMENTS_QUERY,
  SERVICES_QUERY,
  FAQS_QUERY,
  SITE_SETTINGS_QUERY,
} from './queries';
import { showTypes as staticShows } from '../data/showData';

// In-memory promise + value cache so concurrent components share one network request
const cache = new Map();

async function cachedFetch(key, query, fallbackData, allowObject = false) {
  if (!isSanityConfigured || !sanityClient) {
    return fallbackData;
  }

  if (cache.has(key)) {
    return cache.get(key);
  }

  const request = sanityClient
    .fetch(query)
    .then((data) => {
      if (allowObject) {
        if (data && typeof data === 'object' && Object.keys(data).length > 0) {
          cache.set(key, data);
          return data;
        }
        cache.delete(key);
        return fallbackData;
      }

      if (Array.isArray(data) && data.length > 0) {
        cache.set(key, data);
        return data;
      }
      cache.delete(key);
      return fallbackData;
    })
    .catch((error) => {
      cache.delete(key);
      console.warn(`[Sanity] Failed to fetch ${key}, falling back to static data:`, error.message);
      return fallbackData;
    });

  cache.set(key, request);
  return request;
}

const staticBySlug = new Map(staticShows.map((s) => [s.slug, s]));

/**
 * Fetch Show Types (Fusion shows, Drum circles, etc.)
 * Merges static mediaLink / faqs / highlights only when the corresponding Sanity doc leaves them empty.
 */
export async function getShows() {
  const result = await cachedFetch('shows', SHOWS_QUERY, staticShows);
  return result.map((item, index) => {
    const slug = item.slug || item.id || `show-${index}`;
    const staticFallback = staticBySlug.get(slug);

    const heroSource = item.image || item.imageUrl || item.heroImage || staticFallback?.heroImage || '';
    const heroImage = optimizeSanityImage(heroSource, { width: 1400 });

    let gallery = [];
    if (Array.isArray(item.gallery) && item.gallery.length > 0) {
      gallery = item.gallery
        .map((g, i) => {
          const fallbackUrl = Array.isArray(item.galleryUrls) ? item.galleryUrls[i] : '';
          return optimizeSanityImage(g || fallbackUrl, { width: 1000 });
        })
        .filter(Boolean);
    } else if (Array.isArray(item.galleryUrls) && item.galleryUrls.length > 0) {
      gallery = item.galleryUrls.map((u) => optimizeSanityImage(u, { width: 1000 })).filter(Boolean);
    } else if (Array.isArray(staticFallback?.gallery)) {
      gallery = staticFallback.gallery;
    }

    const highlights = Array.isArray(item.highlights) && item.highlights.length > 0
      ? item.highlights.filter(Boolean)
      : (staticFallback?.highlights || []);

    const faqs = Array.isArray(item.faqs) && item.faqs.length > 0
      ? item.faqs.filter((f) => f && f.question && f.answer)
      : (staticFallback?.faqs || []);

    return {
      _id: item._id || slug,
      id: slug,
      slug,
      title: item.title || staticFallback?.title || 'Live Show',
      cardDescription: item.description || item.cardDescription || staticFallback?.cardDescription || '',
      fullDescription:
        item.longDescription ||
        item.fullDescription ||
        item.description ||
        item.cardDescription ||
        staticFallback?.fullDescription ||
        '',
      heroImage,
      mediaLink: item.mediaLink || staticFallback?.mediaLink || '',
      align: index % 2 === 0 ? 'left' : 'right',
      duration: item.duration || staticFallback?.duration || '45-90 minutes',
      idealFor: item.idealFor || staticFallback?.idealFor || '',
      formatLabel: item.formatLabel || 'Live immersive performance',
      highlights,
      gallery,
      faqs,
    };
  });
}

/**
 * Fetch Client Testimonials
 */
export async function getTestimonials(fallbackTestimonials = []) {
  const result = await cachedFetch('testimonials', TESTIMONIALS_QUERY, fallbackTestimonials);
  return result.map((t, index) => ({
    _id: t._id || `${t.name}-${index}`,
    name: t.name,
    role: t.role,
    text: t.text,
    rating: typeof t.rating === 'number' ? t.rating : null,
    featured: Boolean(t.featured),
  }));
}

/**
 * Fetch Milestones & Achievements
 */
export async function getMilestones(fallbackMilestones = []) {
  const result = await cachedFetch('milestones', MILESTONES_QUERY, fallbackMilestones);
  return result.map((item, index) => ({
    _id: item._id || `milestone-${index}`,
    title: item.title,
    subtitle: item.subtitle || '',
    desc: item.description || item.desc || '',
    tag: item.tag || '',
    image: optimizeSanityImage(item.image || item.imageUrl || '', { width: 1000 }),
    fullImage: optimizeSanityImage(item.image || item.imageUrl || '', { width: 2000, quality: 90 }),
    size: item.size || (index === 0 ? 'large' : 'small'),
  }));
}

/**
 * Fetch Instruments
 */
export async function getInstruments(fallbackInstruments = []) {
  const result = await cachedFetch('instruments', INSTRUMENTS_QUERY, fallbackInstruments);
  return result.map((item, i) => ({
    _id: item._id || `instrument-${i}`,
    title: item.title,
    subtitle: item.subtitle || item.desc || '',
    desc: item.desc || '',
    origin: item.origin || '',
    role: item.role || '',
    category: item.category || item.origin || 'Percussion',
    index: `/${String(i + 1).padStart(2, '0')}`,
    image: optimizeSanityImage(item.image || item.imageUrl || '', { width: 1100 }),
    thumb: optimizeSanityImage(item.image || item.imageUrl || '', { width: 260, quality: 75 }),
  }));
}

/**
 * Fetch Live Moments carousel slides
 */
export async function getLiveMoments(fallbackMoments = []) {
  const result = await cachedFetch('liveMoments', LIVE_MOMENTS_QUERY, fallbackMoments);
  return result.map((item, i) => ({
    id: item._id || item.id || `moment-${i}`,
    title: item.title,
    category: item.category || 'Live',
    desc: item.description || item.desc || '',
    img: optimizeSanityImage(item.image || item.imageUrl || item.img || '', { width: 1280 }),
    videoUrl: item.videoUrl || '',
  }));
}

/**
 * Fetch Services & Offerings
 */
export async function getServices(fallbackServices = []) {
  const result = await cachedFetch('services', SERVICES_QUERY, fallbackServices);
  return result.map((item, i) => ({
    _id: item._id || `service-${i}`,
    title: item.title,
    tag: item.tag || 'Performance',
    desc: item.description || item.desc || '',
    image: optimizeSanityImage(item.image || item.imageUrl || fallbackServices[i]?.image || '', { width: 1400 }),
  }));
}

/**
 * Fetch Global FAQs
 */
export async function getFaqs(fallbackFaqs = []) {
  const result = await cachedFetch('faqs', FAQS_QUERY, fallbackFaqs);
  return result.map((item, i) => ({
    _id: item._id || `faq-${i}`,
    question: item.question,
    answer: item.answer,
  }));
}

/**
 * Fetch Site Settings singleton
 */
export async function getSiteSettings(fallbackSettings = null) {
  const data = await cachedFetch('siteSettings', SITE_SETTINGS_QUERY, fallbackSettings, true);
  if (!data) return fallbackSettings;
  return {
    ...data,
    videoThumbnail: data.videoThumbnail || data.videoThumbnailUrl
      ? optimizeSanityImage(data.videoThumbnail || data.videoThumbnailUrl, { width: 1280 })
      : null,
  };
}

export { urlFor, optimizeSanityImage };
