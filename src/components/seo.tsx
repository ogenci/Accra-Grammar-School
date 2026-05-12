import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  type?: string;
  url?: string;
  image?: string;
  structuredData?: Record<string, any>;
}

export default function SEO({
  title = "AGS International School | Premier Private School in Ghana",
  description = "Accra Grammar School (AGS) is a top-tier international private school in Ghana offering a rigorous Cambridge curriculum from preschool to university pathway.",
  type = "website",
  url = "https://www.agsedu.org",
  image = "/sky-shot.jpg", // Placeholder for actual absolute URL or site graphic
  structuredData,
}: SEOProps) {
  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Accra Grammar School",
    url: "https://www.agsedu.org",
    logo: "https://www.agsedu.org/ags-logo.png",
    description: "A premier international private school in Accra, Ghana offering the Cambridge curriculum.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Education Drive",
      addressLocality: "East Legon",
      addressRegion: "Accra",
      addressCountry: "GH",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+233-27-700-0034",
      contactType: "Admissions",
    },
    sameAs: [
      "https://www.facebook.com/agsedu",
      "https://www.twitter.com/agsedu",
      "https://www.instagram.com/agsedu",
    ],
  };

  const schema = structuredData ? { ...defaultSchema, ...structuredData } : defaultSchema;

  return (
    <Helmet>
      {/* Standard SEO */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* Structured Data for Generative Engines (GEO/AEO) */}
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
