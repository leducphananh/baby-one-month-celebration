import { GameApp } from '@/components/GameApp';
import { BABY_CONFIG } from '@/config/babyConfig';

export default function HomePage() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'http://localhost:3000';

  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SocialEvent',
    name: BABY_CONFIG.event.calendarTitle.vi,
    description: BABY_CONFIG.event.calendarDescription.vi,
    startDate: BABY_CONFIG.event.celebrationDateISO,
    endDate: BABY_CONFIG.event.celebrationEndISO,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    url: siteUrl,
    image: BABY_CONFIG.gallery.map((g) => `${siteUrl}${g.src}`),
    location: {
      '@type': 'Place',
      name: BABY_CONFIG.event.venueName.vi,
      address: {
        '@type': 'PostalAddress',
        streetAddress: BABY_CONFIG.event.venueAddress.vi,
        addressCountry: 'VN',
      },
    },
    organizer: {
      '@type': 'Person',
      name: BABY_CONFIG.baby.parentsNames.vi,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <GameApp />
    </>
  );
}
