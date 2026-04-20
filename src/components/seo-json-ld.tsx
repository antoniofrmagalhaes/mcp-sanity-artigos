type SeoJsonLdProps = {
  data: unknown;
};

export default function SeoJsonLd({ data }: Readonly<SeoJsonLdProps>) {
  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
