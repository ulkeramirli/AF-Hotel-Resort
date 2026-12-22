import { MetadataRoute } from 'next';
import { connectDB } from '@/lib/db';
import Room from '@/models/Room';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://afhotel.az';

  // osnovniye stranici sayta
  const staticRoutes = [
    { url: '', priority: 1.0, changeFrequency: 'daily' as const },
    { url: '/rooms', priority: 0.95, changeFrequency: 'daily' as const },
    { url: '/aquapark', priority: 0.9, changeFrequency: 'weekly' as const },
    { url: '/wonderland', priority: 0.85, changeFrequency: 'weekly' as const },
    { url: '/restoran', priority: 0.85, changeFrequency: 'weekly' as const },
    { url: '/booking', priority: 0.9, changeFrequency: 'daily' as const },
    { url: '/reviews', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/about', priority: 0.75, changeFrequency: 'monthly' as const },
    { url: '/contacts', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/booking-policy', priority: 0.4, changeFrequency: 'yearly' as const },
    { url: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
    { url: '/cookie-policy', priority: 0.3, changeFrequency: 'yearly' as const },
  ];

  let dynamicRoutes: { url: string; priority: number; changeFrequency: 'weekly'; lastModified: Date }[] = [];

  try {
    await connectDB();

    // berem aktivniye nomera iz bazi
    const rooms = await Room.find({ isAvailable: true }).select('_id updatedAt').lean();
    dynamicRoutes = rooms.map((room) => ({
      url: `/rooms/${room._id.toString()}`,
      priority: 0.85,
      changeFrequency: 'weekly' as const,
      lastModified: room.updatedAt || new Date(),
    }));
  } catch (err) {
    console.error('Error generating dynamic sitemap:', err);
  }

  const allRoutes = [
    ...staticRoutes.map((r) => ({ ...r, lastModified: new Date() })),
    ...dynamicRoutes,
  ];

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route.url}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    alternates: {
      languages: {
        'az-AZ': `${baseUrl}${route.url}`,
        'en-US': `${baseUrl}${route.url}?lang=en`,
        'ru-RU': `${baseUrl}${route.url}?lang=ru`,
        'x-default': `${baseUrl}${route.url}`,
      },
    },
  }));
}
