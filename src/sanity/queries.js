/**
 * Optimized GROQ Queries for Beat Gurus
 * Only projects required fields to keep network payload minimal and fast.
 */

export const SHOWS_QUERY = `*[_type == "show"] | order(order asc, _createdAt asc) {
  _id,
  title,
  "slug": slug.current,
  duration,
  idealFor,
  formatLabel,
  mediaLink,
  description,
  longDescription,
  highlights,
  faqs[]{ question, answer },
  image,
  "imageUrl": image.asset->url,
  gallery,
  "galleryUrls": gallery[].asset->url,
  order
}`;

export const TESTIMONIALS_QUERY = `*[_type == "testimonial"] | order(order asc, _createdAt asc) {
  _id,
  name,
  role,
  text,
  rating,
  featured,
  order
}`;

export const MILESTONES_QUERY = `*[_type == "milestone"] | order(order asc, _createdAt asc) {
  _id,
  title,
  subtitle,
  description,
  tag,
  size,
  image,
  "imageUrl": image.asset->url,
  order
}`;

export const INSTRUMENTS_QUERY = `*[_type == "instrument"] | order(order asc, _createdAt asc) {
  _id,
  title,
  category,
  subtitle,
  origin,
  role,
  desc,
  image,
  "imageUrl": image.asset->url,
  order
}`;

export const LIVE_MOMENTS_QUERY = `*[_type == "liveMoment"] | order(order asc, _createdAt asc) {
  _id,
  title,
  category,
  description,
  videoUrl,
  image,
  "imageUrl": image.asset->url,
  order
}`;

export const SERVICES_QUERY = `*[_type == "service"] | order(order asc, _createdAt asc) {
  _id,
  title,
  tag,
  description,
  image,
  "imageUrl": image.asset->url,
  order
}`;

export const FAQS_QUERY = `*[_type == "faq"] | order(order asc, _createdAt asc) {
  _id,
  question,
  answer,
  order
}`;

export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0] {
  heroLine1,
  heroLine2,
  heroPrimaryCta,
  heroSecondaryCta,
  marqueeWords,
  aboutHeadline,
  aboutParagraph1,
  aboutParagraph2,
  aboutTags,
  aboutStats[]{ end, suffix, label, desc },
  videoDescription,
  youtubeEmbedId,
  youtubeChannelUrl,
  videoThumbnail,
  "videoThumbnailUrl": videoThumbnail.asset->url,
  contactEmail,
  contactIntro,
  location,
  instagramUrl,
  facebookUrl,
  youtubeUrl,
  googleReviewUrl
}`;
