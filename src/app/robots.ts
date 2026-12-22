import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/api-docs', '/account/', '/login', '/auth/', '/payment/'],
      },
    ],
    sitemap: 'https://afhotel.az/sitemap.xml',
    host: 'https://afhotel.az',
  };
}
