export default function SchemaMarkup() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Pushpadeep Global Trade and Services",
    "image": "https://customer-assets.emergentagent.com/job_solar-chandrapur/artifacts/mb1i0ot5_solar%20business.jpeg",
    "description": "Leading solar panel installation company in Maharashtra with 100+ successful projects. Government approved contractor for residential, commercial, and industrial solar solutions.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Chandrapur",
      "addressLocality": "Chandrapur",
      "addressRegion": "Maharashtra",
      "postalCode": "442401",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 19.9615,
      "longitude": 79.2961
    },
    "url": "https://pushpadeepglobal.com",
    "telephone": "+91-8055549339",
    "priceRange": "₹₹",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    ],
    "sameAs": [
      "https://facebook.com/pushpadeepsolar/",
      "https://www.instagram.com/pushpadeepsolar/",
      "https://x.com/pushpadeepsolar",
      "https://linkedin.com/in/pushpadeepsolar"
    ],
    "areaServed": [
      {"@type": "City", "name": "Chandrapur"},
      {"@type": "City", "name": "Nagpur"},
      {"@type": "City", "name": "Pune"},
      {"@type": "City", "name": "Wardha"},
      {"@type": "City", "name": "Amravati"},
      {"@type": "City", "name": "Yavatmal"},
      {"@type": "City", "name": "Bhandara"}
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "100"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Solar Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Residential Solar Installation"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Commercial Solar Solutions"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Industrial Solar Projects"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Government Tender Execution"
          }
        }
      ]
    }
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Pushpadeep Global Trade and Services",
    "url": "https://pushpadeepglobal.com",
    "logo": "https://customer-assets.emergentagent.com/job_solar-chandrapur/artifacts/mb1i0ot5_solar%20business.jpeg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-8055549339",
      "contactType": "sales",
      "areaServed": "IN",
      "availableLanguage": ["English", "Hindi", "Marathi"]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
    </>
  );
}
