import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://www.atlanticautomations.ca/',
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
