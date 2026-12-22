import { Metadata } from 'next';
import ReviewsPageClient from './ReviewsPageClient';

export const metadata: Metadata = {
  title: 'Qonaq Rəyləri | AF Hotel & Aqua Park | Novxanı, Bakı',
  description: 'AF Hotel & Aqua Park haqqında qonaqlarımızın rəyləri və təəssüratları. Real müştəri şərhlərini oxuyun.',
  keywords: ['AF Hotel rəylər', 'AF Hotel reviews', 'AF Hotel отзывы', 'qonaq rəyləri', 'musteri serhleri'],
  openGraph: {
    title: 'Qonaq Rəyləri | AF Hotel & Aqua Park',
    description: 'AF Hotel & Aqua Park haqqında qonaqlarımızın rəyləri və təəssüratları.',
    url: 'https://afhotel.az/reviews',
    images: [
      {
        url: '/AF-reviews.jpg',
        width: 1200,
        height: 630,
        alt: 'AF Hotel Rəylər - Novxanı',
      },
    ],
    locale: 'az_AZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Qonaq Rəyləri | AF Hotel & Aqua Park',
    description: 'AF Hotel & Aqua Park haqqında real qonaq rəyləri.',
    images: ['/AF-reviews.jpg'],
  },
  alternates: {
    canonical: 'https://afhotel.az/reviews',
    languages: {
      'az-AZ': 'https://afhotel.az/reviews',
      'en-US': 'https://afhotel.az/reviews?lang=en',
      'ru-RU': 'https://afhotel.az/reviews?lang=ru',
      'x-default': 'https://afhotel.az/reviews',
    },
  }
};

export default function ReviewsPage() {
  return <ReviewsPageClient />;
}
