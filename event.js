export const event = {
  "@context": "https://schema.org",
  "@type": "SportsEvent",
  url: "http://www.schachmatt-mannheim.de",
  name: "Schachmatt Mannheim",
  description: "Feuerwehr-Treppenlauf im K.O.-System",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  organizer: {
    "@type": "Person",
    name: "Stefan Matheis",
    email: "mailto:stefan.matheis@schachmatt-mannheim.de",
    telephone: "+49 160 970 48 114",
  },
  location: {
    "@type": "Place",
    name: "Victoria Turm Mannheim",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Am Victoria-Turm 2",
      postalCode: "68163",
      addressLocality: "Mannheim",
      addressRegion: "BW",
      addressCountry: "DE",
    },
  },
  image: ["https://www.schachmatt-mannheim.de/og.jpg"],
};
export const formattedDate = new Date(event.startDate).toLocaleDateString(
  "de-DE",
  {
    weekday: "long",
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  },
);
