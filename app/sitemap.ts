import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://dotxiv.vercel.app'
  const slugs = ['positional-astronomy', 'observational-astronomy', 'photometry-instrumentation', 'celestial-mechanics', 'solar-system-astronomy', 'stellar-astronomy', 'galactic-astronomy', 'cosmology']

  return [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/constellations`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/messier`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/notes`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/library`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/resources`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    ...slugs.map((slug) => ({ url: `${baseUrl}/notes/${slug}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ]
}
