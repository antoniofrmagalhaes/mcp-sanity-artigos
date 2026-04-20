import type { Metadata } from "next";

export const siteUrl = "https://nathaliavaladares.adv.br";
export const siteName = "Nathália Valadares Advocacia";
export const defaultLocale = "pt_BR";
export const defaultOgImage = `${siteUrl}/logo.png`;

type PageMetadataInput = {
  path: string;
  title: string;
  description: string;
};

export function buildPageMetadata({
  path,
  title,
  description,
}: PageMetadataInput): Metadata {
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
    name: siteName,
    url: siteUrl,
    image: defaultOgImage,
    email: "contato@nathaliavaladares.adv.br",
    telephone: "+55 67 99127-8331",
    areaServed: "BR",
    availableLanguage: ["pt-BR"],
    founder: {
      "@type": "Person",
      name: "Nathália de Campos Valadares",
      jobTitle: "Advogada",
      alumniOf: "Pontifícia Universidade Católica de Minas Gerais",
      sameAs: [
        "https://www.linkedin.com/in/nath%C3%A1lia-de-campos-valadares-124462113/",
        "http://lattes.cnpq.br/2654924105669407",
      ],
    },
    sameAs: [
      "https://www.linkedin.com/in/nath%C3%A1lia-de-campos-valadares-124462113/",
    ],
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
