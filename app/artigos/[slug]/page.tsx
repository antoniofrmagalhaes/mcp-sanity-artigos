import Link from "next/link";
import { siteContent } from "../../content/site-content";

type ArticlePageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const content = siteContent.pages.article.dummy;

  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-full max-w-[920px] px-6 lg:px-10">
        <p className="text-[14px] font-medium uppercase tracking-[0.28em] text-[var(--color-humanity)]">
          {content.eyebrow}
        </p>
        <h1 className="mt-4 font-serif text-[64px] leading-[0.94] tracking-[-0.05em] text-[var(--color-trust)]">
          {content.title}
        </h1>
        <p className="mt-6 text-[18px] leading-[1.7] text-[rgba(36,68,62,0.74)]">
          {content.descriptionPrefix} <strong>{slug}</strong>. O layout já está
          pronto para receber o conteúdo editorial completo depois.
        </p>
        <Link
          href={content.backHref}
          className="mt-10 inline-flex items-center border border-[rgba(160,128,93,0.44)] px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-colors duration-200 hover:bg-[rgba(203,170,139,0.12)]"
        >
          {content.backLabel}
        </Link>
      </div>
    </section>
  );
}
