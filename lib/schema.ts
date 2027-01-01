import { CONTACT, HOURS, INSTABASE_URL, ACCESS, ADDRESS, BOOKING_URL, EQUIPMENT_FREE, FAQS, NETWORK, OPTIONS_PAID, PRICING, RATING, SITE, SITE_URL, SPEC } from "@/lib/site";

const VENUE_ID = `${SITE_URL}/#venue`;

/** LocalBusiness + EventVenue（トップページ用） */
export function venueSchema() {
  const amenities = [
    ...EQUIPMENT_FREE.flatMap((g) => g.items).map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    ...NETWORK.rows.map((n) => ({ "@type": "LocationFeatureSpecification", name: `${n.type}（${n.speed}）`, value: true })),
    { "@type": "LocationFeatureSpecification", name: "土足OK", value: true },
    { "@type": "LocationFeatureSpecification", name: "飲食持込可（飲酒・火器の使用・調理は厳禁）", value: true },
  ];

  return {
    "@type": ["LocalBusiness", "EventVenue"],
    "@id": VENUE_ID,
    name: SITE.name,
    alternateName: ["NEST301", SITE.nameEn],
    description: SITE.summary,
    url: `${SITE_URL}/`,
    image: [`${SITE_URL}/images/gallery/room-tables-window.jpg`, `${SITE_URL}/images/gallery/room-overview.jpg`, `${SITE_URL}/images/gallery/exterior-building.jpg`],
    logo: `${SITE_URL}/images/logo-mark.png`,
    address: {
      "@type": "PostalAddress",
      addressCountry: "JP",
      addressRegion: ADDRESS.postalRegion,
      addressLocality: ADDRESS.locality,
      postalCode: ADDRESS.postalCode,
      streetAddress: `${ADDRESS.street} ${ADDRESS.building}`,
    },
    geo: { "@type": "GeoCoordinates", latitude: ADDRESS.geo.lat, longitude: ADDRESS.geo.lng },
    hasMap: ADDRESS.mapUrl,
    email: CONTACT.email,
    maximumAttendeeCapacity: SPEC.capacityMax,
    floorSize: { "@type": "QuantitativeValue", value: SPEC.area, unitCode: "MTK", unitText: "㎡" },
    smokingAllowed: false,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: HOURS.open,
      closes: "23:59",
    },
    priceRange: `¥${PRICING.hourly.toLocaleString("ja-JP")}〜/時間`,
    currenciesAccepted: "JPY",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: RATING.value,
      bestRating: RATING.best,
      worstRating: 1,
      ratingCount: RATING.count,
      reviewCount: RATING.count,
    },
    amenityFeature: amenities,
    additionalProperty: [
      ...ACCESS.map((a) => ({ "@type": "PropertyValue", name: `${a.station}（${a.line}）からのアクセス`, value: `徒歩${a.minutes}分` })),
      { "@type": "PropertyValue", name: "目印", value: ADDRESS.landmark },
      { "@type": "PropertyValue", name: "定員", value: SPEC.capacityLabel },
      { "@type": "PropertyValue", name: "広さ", value: `${SPEC.areaLabel}（${SPEC.type}）` },
      { "@type": "PropertyValue", name: "評価の出典", value: `${RATING.source}（${RATING.count}件）` },
      ...RATING.badges.map((b) => ({ "@type": "PropertyValue", name: "認定・対応", value: b })),
    ],
    makesOffer: [
      {
        "@type": "Offer",
        name: "基本プラン（平日・土日祝、最低1時間〜）",
        priceCurrency: "JPY",
        price: PRICING.hourly,
        priceSpecification: { "@type": "UnitPriceSpecification", price: PRICING.hourly, priceCurrency: "JPY", valueAddedTaxIncluded: true, unitCode: "HUR", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "HUR" } },
        url: BOOKING_URL,
      },
      ...(PRICING.daily !== null
        ? [
            {
              "@type": "Offer",
              name: "1日貸切サテライトオフィスプラン",
              description: `1日あたり${PRICING.daily.toLocaleString("ja-JP")}円（税込）〜`,
              priceCurrency: "JPY",
              price: PRICING.daily,
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                minPrice: PRICING.daily,
                price: PRICING.daily,
                priceCurrency: "JPY",
                valueAddedTaxIncluded: true,
                unitCode: "DAY",
                referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "DAY" },
              },
              url: BOOKING_URL,
            },
          ]
        : []),
      ...OPTIONS_PAID.map((o) => ({
        "@type": "Offer",
        name: `${o.name}（有料オプション）`,
        description: o.detail,
        priceCurrency: "JPY",
        price: o.price,
        priceSpecification: { "@type": "UnitPriceSpecification", price: o.price, priceCurrency: "JPY", valueAddedTaxIncluded: true, unitText: `1${o.unit}あたり` },
      })),
    ],
    potentialAction: {
      "@type": "ReserveAction",
      target: { "@type": "EntryPoint", urlTemplate: BOOKING_URL, actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"] },
    },
    sameAs: [INSTABASE_URL, CONTACT.lineUrl],
  };
}

export function faqSchema() {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE.name,
    inLanguage: "ja",
    about: { "@id": VENUE_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "トップ", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
