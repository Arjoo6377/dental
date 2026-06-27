import { useEffect } from 'react';
import { brand, clinicInfo, doctorProfile, googleReviews } from '../data/content';

export default function LocalBusinessSchema() {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Dentist',
          '@id': '#dentist',
          name: `${brand.name} ${brand.suffix}`,
          description: brand.seoDescription,
          url: clinicInfo.website,
          telephone: clinicInfo.phone,
          email: clinicInfo.email,
          image: clinicInfo.website + '/images/hero.jpg',
          priceRange: '$$',
          address: {
            '@type': 'PostalAddress',
            streetAddress: clinicInfo.streetAddress,
            addressLocality: 'Gurgaon',
            addressRegion: 'Haryana',
            postalCode: clinicInfo.postalCode,
            addressCountry: 'IN',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: clinicInfo.geo.lat,
            longitude: clinicInfo.geo.lng,
          },
          areaServed: {
            '@type': 'City',
            name: 'Gurgaon',
          },
          medicalSpecialty: [
            'Conservative Dentistry',
            'Endodontics',
            'Cosmetic Dentistry',
            'Aesthetic Medicine',
          ],
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: String(googleReviews.rating),
            reviewCount: String(googleReviews.reviewCount),
            bestRating: '5',
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
              opens: '09:00',
              closes: '19:00',
            },
          ],
          sameAs: [googleReviews.profileUrl],
        },
        {
          '@type': 'Person',
          name: doctorProfile.name,
          jobTitle: doctorProfile.title,
          worksFor: { '@id': '#dentist' },
          knowsAbout: doctorProfile.expertise,
          hasCredential: doctorProfile.qualifications.map((q) => ({
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'degree',
            name: q,
          })),
        },
        ...googleReviews.featuredReviews.map((review) => ({
          '@type': 'Review',
          author: { '@type': 'Person', name: review.author },
          reviewRating: {
            '@type': 'Rating',
            ratingValue: String(review.rating),
            bestRating: '5',
          },
          reviewBody: review.text,
          itemReviewed: { '@id': '#dentist' },
        })),
      ],
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'local-business-schema';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.getElementById('local-business-schema')?.remove();
    };
  }, []);

  return null;
}
