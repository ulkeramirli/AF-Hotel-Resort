import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Onlayn Rezervasiya | Otaq Bronu",
  description:
    "AF Hotel & Aqua Park Novxanıda otaqları birbaşa rəsmi saytdan ən sərfəli qiymətlərlə onlayn bron edin. Təhlükəsiz ödəniş və dərhal təsdiq.",
  keywords: [
    "AF Hotel bron",
    "AF Hotel rezervasiya",
    "Novxanı otaq bronu",
    "AF Hotel booking",
    "бронирование AF Hotel",
    "отель Новханы забронировать",
  ],
  openGraph: {
    title: "Onlayn Rezervasiya | AF Hotel & Aqua Park",
    description:
      "AF Hotel & Aqua Park Novxanıda otaqları rəsmi saytdan birbaşa və təhlükəsiz bron edin.",
    url: "https://afhotel.az/booking",
    images: [
      {
        url: "/AF-aqua.jpg",
        width: 1200,
        height: 630,
        alt: "AF Hotel & Aqua Park Onlayn Rezervasiya",
      },
    ],
    locale: "az_AZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Onlayn Rezervasiya | AF Hotel & Aqua Park",
    description:
      "AF Hotel & Aqua Park Novxanıda otaqları rəsmi saytdan birbaşa bron edin.",
    images: ["/AF-aqua.jpg"],
  },
  alternates: {
    canonical: "https://afhotel.az/booking",
    languages: {
      "az-AZ": "https://afhotel.az/booking",
      "en-US": "https://afhotel.az/booking?lang=en",
      "ru-RU": "https://afhotel.az/booking?lang=ru",
      "x-default": "https://afhotel.az/booking",
    },
  },
};

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
