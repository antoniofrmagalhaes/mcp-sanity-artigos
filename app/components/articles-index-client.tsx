'use client';

import Link from "next/link";
import { Search } from "lucide-react";
import { useDeferredValue, useState } from "react";
import type { ArticleListItem } from "../content/articles-content";

type ArticlesIndexClientProps = Readonly<{
  articles: ArticleListItem[];
}>;

export default function ArticlesIndexClient({
  articles,
}: ArticlesIndexClientProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const normalizedQuery = deferredQuery.trim().toLowerCase();

  const filteredArticles = articles.filter((article) => {
    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      article.category,
      article.title,
      article.excerpt,
      article.publishedAt,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const featuredArticle =
    filteredArticles.find((article) => article.featured) ?? filteredArticles[0];
  const remainingArticles = filteredArticles.filter(
    (article) => article.slug !== featuredArticle?.slug,
  );

  return (
    <div className="pb-24">
      <section className="bg-[var(--color-trust)]">
        <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:px-10">
          <div className="max-w-[760px]">
            <p className="text-[14px] font-medium uppercase tracking-[0.32em] text-[#d8b68a]">
              Conteúdo editorial
            </p>
            <h1 className="mt-4 font-serif text-[68px] leading-[0.92] tracking-[-0.05em] text-[#f7f4ef]">
              Artigos para orientar decisões difíceis com mais clareza.
            </h1>
            <p className="mt-6 max-w-[620px] text-[18px] leading-[1.7] text-[rgba(247,244,239,0.78)]">
              Uma biblioteca dummy com temas de família e sucessões, pensada
              para simular uma área editorial completa do escritório.
            </p>
          </div>

          <div className="border border-white/10 bg-[rgba(247,244,239,0.06)] p-6 backdrop-blur-sm">
            <label className="block">
              <span className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#d8b68a]">
                Buscar artigo
              </span>
              <div className="mt-3 flex items-center gap-3 border border-white/12 bg-white px-4 py-4">
                <Search
                  aria-hidden="true"
                  className="h-4.5 w-4.5 shrink-0 text-[var(--color-humanity)]"
                  strokeWidth={1.8}
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Ex.: inventário, guarda, partilha..."
                  className="w-full bg-transparent text-[15px] text-[var(--color-trust)] outline-none placeholder:text-[rgba(36,68,62,0.38)]"
                />
              </div>
            </label>
            <p className="mt-4 text-[13px] leading-[1.6] text-[rgba(247,244,239,0.72)]">
              {filteredArticles.length} artigo{filteredArticles.length === 1 ? "" : "s"} encontrado
              {filteredArticles.length === 1 ? "" : "s"}.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          {featuredArticle ? (
            <article className="grid gap-8 border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] p-8 shadow-[0_16px_40px_rgba(15,23,42,0.06)] lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
              <div className="max-w-[720px]">
                <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                  Destaque
                </p>
                <h2 className="mt-4 font-serif text-[56px] leading-[0.94] tracking-[-0.05em] text-[var(--color-trust)]">
                  {featuredArticle.title}
                </h2>
                <p className="mt-5 text-[18px] leading-[1.7] text-[rgba(36,68,62,0.72)]">
                  {featuredArticle.excerpt}
                </p>

                <div className="mt-8 flex flex-wrap gap-4 text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-lightness)]">
                  <span>{featuredArticle.category}</span>
                  <span>{featuredArticle.publishedAt}</span>
                  <span>{featuredArticle.readTime}</span>
                </div>

                <Link
                  href={`/artigos/${featuredArticle.slug}`}
                  className="mt-10 inline-flex items-center border border-[rgba(160,128,93,0.44)] px-5 py-3 text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-colors duration-200 hover:bg-[rgba(203,170,139,0.12)]"
                >
                  Ler artigo completo
                </Link>
              </div>

              <div className="flex items-end justify-start lg:justify-end">
                <div className="w-full max-w-[340px] border border-[rgba(36,68,62,0.08)] bg-white p-6">
                  <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
                    Temas recorrentes
                  </p>
                  <ul className="mt-5 space-y-4 text-[16px] leading-[1.5] text-[var(--color-trust)]">
                    <li>Inventário judicial e extrajudicial</li>
                    <li>Convivência, guarda e alimentos</li>
                    <li>Partilha de bens e patrimônio</li>
                    <li>Prevenção de conflitos sucessórios</li>
                  </ul>
                </div>
              </div>
            </article>
          ) : null}

          <div className="mt-16 flex items-end justify-between gap-6">
            <div>
              <p className="text-[14px] font-medium uppercase tracking-[0.3em] text-[var(--color-humanity)]">
                Todos os artigos
              </p>
              <h2 className="mt-3 font-serif text-[52px] leading-[0.96] tracking-[-0.04em] text-[var(--color-trust)]">
                Listagem completa
              </h2>
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="mt-10 border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] px-6 py-12 text-center shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
              <p className="font-serif text-[34px] leading-[1.05] text-[var(--color-trust)]">
                Nenhum artigo encontrado.
              </p>
              <p className="mx-auto mt-4 max-w-[560px] text-[17px] leading-[1.7] text-[rgba(36,68,62,0.72)]">
                Ajuste a busca para testar outros termos dummy como
                inventário, guarda, divórcio, partilha ou sucessão.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {remainingArticles.map((article) => (
                <article
                  key={article.slug}
                  className="flex min-h-[320px] flex-col border border-[rgba(36,68,62,0.08)] bg-white p-7 shadow-[0_12px_30px_rgba(15,23,42,0.05)]"
                >
                  <div className="flex flex-wrap gap-3 text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                    <span>{article.category}</span>
                    <span>{article.publishedAt}</span>
                  </div>

                  <h3 className="mt-5 font-serif text-[34px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)]">
                    {article.title}
                  </h3>

                  <p className="mt-5 flex-1 text-[16px] leading-[1.7] text-[rgba(36,68,62,0.72)]">
                    {article.excerpt}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-lightness)]">
                      {article.readTime}
                    </span>
                    <Link
                      href={`/artigos/${article.slug}`}
                      className="inline-flex items-center text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-opacity duration-200 hover:opacity-80"
                    >
                      Ler artigo
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
