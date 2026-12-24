import type { MetadataRoute } from 'next'
import { services } from '@/lib/services'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://www.atlanticautomations.ca/',
      changeFrequency: 'monthly',
      priority: 1,
    },
    { url: 'https://www.atlanticautomations.ca/about/noah-blanchard' },
    { url: 'https://www.atlanticautomations.ca/ai-solutions-newfoundland' },
    { url: 'https://www.atlanticautomations.ca/ai-receptionist-newfoundland' },
    { url: 'https://www.atlanticautomations.ca/guides/what-to-automate-first' },
    { url: 'https://www.atlanticautomations.ca/case-studies/rocky-brook-acres' },
    ...services.map((service) => ({
      url: `https://www.atlanticautomations.ca/services/${service.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
