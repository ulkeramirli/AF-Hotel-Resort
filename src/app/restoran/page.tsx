import { Metadata } from 'next';
import RestoranPageClient from './RestoranPageClient';

export const metadata: Metadata = {
  title: 'Restoranlar və Barlar | Novxanıda Ən Dadlı Təamlar | AF Hotel',
  description: 'AF Hotel-in dəniz mənzərəli restoranlarında Azərbaycan, Avropa və Gürcü mətbəxinin ən dadlı təamlarını dada, barlarında dincələ bilərsiniz.',
  keywords: ['AF Hotel restoran', 'Novxanı restoranlar', 'dənizkənarı restoran', 'AF Hotel menu', 'Baku fine dining', 'ailevi restoran', 'restoran novxani'],
  openGraph: {
    title: 'Restoranlar və Barlar | AF Hotel & Aqua Park',
    description: 'AF Hotel-in dəniz mənzərəli restoranlarında Azərbaycan, Avropa və Gürcü mətbəxinin ən dadlı təamlarını dada bilərsiniz.',
    url: 'https://afhotel.az/restoran',
    images: [
      {
        url: '/restoran1.jpg',
        width: 1200,
        height: 630,
        alt: 'Restoranlar və Barlar - AF Hotel Novxani',
      },
    ],
    locale: 'az_AZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Restoranlar və Barlar | AF Hotel & Aqua Park',
    description: 'AF Hotel-in dəniz mənzərəli restoranlarında Azərbaycan, Avropa və Gürcü mətbəxinin ən dadlı təamları.',
    images: ['/restoran1.jpg'],
  },
  alternates: {
    canonical: 'https://afhotel.az/restoran',
    languages: {
      'az-AZ': 'https://afhotel.az/restoran',
      'en-US': 'https://afhotel.az/restoran?lang=en',
      'ru-RU': 'https://afhotel.az/restoran?lang=ru',
      'x-default': 'https://afhotel.az/restoran',
    },
  }
};

export default function RestoranPage() {
  return <RestoranPageClient />;
}
