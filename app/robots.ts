import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/vsl', '/landingvsl', '/validacion'],
      },
    ],
    sitemap: 'https://madketing.io/sitemap.xml',
  }
}
