import type { Metadata } from "next";

export const siteUrl = "https://nathaliavaladares.com.br";
export const siteName = "Nathália Valadares Advocacia";
export const defaultLocale = "pt_BR";
export const defaultOgImage = `${siteUrl}/images/brand/og-logo.png`;
export const attorneyName = "Nathália de Campos Valadares";
export const officeCity = "Belo Horizonte";
export const officeState = "MG";
export const officeCountry = "BR";
export const officePhone = "+55 31 97224-1802";
export const officeEmail = "contato@nathaliavaladares.com.br";
export const linkedinUrl =
  "https://www.linkedin.com/in/nath%C3%A1lia-de-campos-valadares-124462113/";
export const lattesUrl = "http://lattes.cnpq.br/2654924105669407";

type PageMetadataInput = {
  path: string;
  title: string;
  description: string;
};

export function buildPageMetadata({ path, title, description }: PageMetadataInput): Metadata {
  const canonicalUrl = new URL(path, siteUrl).toString();

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: defaultLocale,
      url: canonicalUrl,
      siteName,
      title,
      description,
      images: [
        {
          url: defaultOgImage,
          width: 1200,
          height: 630,
          alt: siteName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultOgImage],
    },
  };
}

export function buildLegalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${siteUrl}/#legal-service`,
    name: siteName,
    url: siteUrl,
    image: defaultOgImage,
    email: officeEmail,
    telephone: officePhone,
    address: {
      "@type": "PostalAddress",
      addressLocality: officeCity,
      addressRegion: officeState,
      addressCountry: officeCountry,
    },
    areaServed: [
      {
        "@type": "City",
        name: `${officeCity}/${officeState}`,
      },
      {
        "@type": "Country",
        name: "Brasil",
      },
    ],
    availableLanguage: ["pt-BR"],
    foundingLocation: {
      "@type": "City",
      name: officeCity,
      containedInPlace: {
        "@type": "State",
        name: "Minas Gerais",
      },
    },
    founder: {
      "@id": `${siteUrl}/#attorney`,
    },
    sameAs: [linkedinUrl],
    parentOrganization: {
      "@id": `${siteUrl}/#organization`,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: officePhone,
      email: officeEmail,
      areaServed: "BR",
      availableLanguage: ["pt-BR"],
    },
    knowsAbout: [
      "Direito de Família",
      "Direito das Sucessões",
      "Planejamento Sucessório",
      "Planejamento Patrimonial",
      "Inventário",
      "Guarda e convivência",
      "Pensão alimentícia",
      "Divórcio",
    ],
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    url: siteUrl,
    logo: defaultOgImage,
    image: defaultOgImage,
    email: officeEmail,
    telephone: officePhone,
    address: {
      "@type": "PostalAddress",
      addressLocality: officeCity,
      addressRegion: officeState,
      addressCountry: officeCountry,
    },
    sameAs: [linkedinUrl, lattesUrl],
  };
}

export function buildAttorneySchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Person", "Attorney"],
    "@id": `${siteUrl}/#attorney`,
    name: attorneyName,
    url: siteUrl,
    image: defaultOgImage,
    email: officeEmail,
    telephone: officePhone,
    jobTitle: "Advogada",
    worksFor: {
      "@id": `${siteUrl}/#organization`,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Pontifícia Universidade Católica de Minas Gerais",
    },
    knowsAbout: [
      "Direito de Família",
      "Direito das Sucessões",
      "Planejamento Patrimonial",
      "Planejamento Sucessório",
      "Inventário",
      "Divórcio",
      "Guarda e convivência",
      "Pensão alimentícia",
    ],
    sameAs: [linkedinUrl, lattesUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: officeCity,
      addressRegion: officeState,
      addressCountry: officeCountry,
    },
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: siteName,
    inLanguage: "pt-BR",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  };
}

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).toString(),
    })),
  };
}

export function buildFaqSchema(
  items: Array<{
    question: string;
    answer: string;
  }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.replace(/\n+/g, " ").trim(),
      },
    })),
  };
}
