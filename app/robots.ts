import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/vsl', '/landingvsl'],
      },
    ],
    sitemap: 'https://madketing.io/sitemap.xml',
  }
}
