'use client';

import Link from "next/link";
import { ArrowUpRight, LayoutGrid, List, Search } from "lucide-react";
import { useDeferredValue, useState } from "react";
import { useArticles } from "../hooks/use-articles";

const articleCtaHref = "/servicos";
const articleCtaLabel = "Saiba mais";

export default function ArticlesIndexClient() {
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"cards" | "list">("cards");
  const deferredQuery = useDeferredValue(query);
  const normalizedQuery = deferredQuery.trim().toLowerCase();
  const {
    featuredArticle,
    articles,
    total,
    isLoading,
    isLoadingMore,
    isEmpty,
    error,
    hasMore,
    loadMore,
  } = useArticles(normalizedQuery);

  return (
    <div className="pb-24">
      <section
        data-config-section="articles-hero"
        data-config-label="Artigos capa"
        data-default-background-style="none"
        className="bg-[var(--color-trust)]"
      >
        <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:px-10">
          <div className="max-w-[760px]">
            <p className="type-kicker-centered text-[#d8b68a]">
              Conteúdo editorial
            </p>
            <h1 className="mt-4 font-serif text-[48px] leading-[0.92] tracking-[-0.05em] text-[#f7f4ef]">
              Artigos jurídicos para informar e aprofundar com clareza
            </h1>
            <p className="mt-6 max-w-[620px] text-[18px] leading-[1.7] text-[rgba(247,244,239,0.78)]">
              Conteúdos para tirar dúvidas do dia a dia, reunidos a publicações
              técnicas e científicas que aprofundam temas de família e sucessões
              de quem entende do assunto.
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
              {total} artigo{total === 1 ? "" : "s"} encontrado{total === 1 ? "" : "s"}.
            </p>
          </div>
        </div>
      </section>

      <section
        data-config-section="articles-list"
        data-config-label="Artigos listagem"
        data-default-background-style="none"
        className="bg-white py-20"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          {isLoading ? (
            <article className="grid gap-8 border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] p-8 shadow-[0_16px_40px_rgba(15,23,42,0.06)] lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
              <div className="max-w-[720px]">
                <div className="h-4 w-24 animate-pulse bg-[rgba(36,68,62,0.08)]" />
                <div className="mt-4 h-32 animate-pulse bg-[rgba(36,68,62,0.08)]" />
                <div className="mt-5 h-24 animate-pulse bg-[rgba(36,68,62,0.06)]" />
              </div>
              <div className="h-56 animate-pulse bg-[rgba(36,68,62,0.05)]" />
            </article>
          ) : featuredArticle ? (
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
                  href={articleCtaHref}
                  className="action-base type-action-label cta-outline-light group mt-10"
                >
                  {articleCtaLabel}
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                    strokeWidth={1.8}
                  />
                </Link>
              </div>

              <div className="flex items-end justify-start lg:justify-end">
                <div className="w-full max-w-[340px] border border-[rgba(36,68,62,0.08)] bg-white p-6">
                  <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
                    Temas recorrentes
                  </p>
                  <ul className="mt-5 space-y-4 text-[16px] leading-[1.5] text-[var(--color-trust)]">
                    <li>Estratégia para decisões jurídicas complexas</li>
                    <li>Leitura preventiva de riscos e cenários</li>
                    <li>Organização patrimonial e familiar</li>
                    <li>Critérios práticos para atuação segura</li>
                  </ul>
                </div>
              </div>
            </article>
          ) : null}

          <div className="mt-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="type-kicker-centered text-[var(--color-humanity)]">
                Todos os artigos
              </p>
              <h2 className="mt-3 font-serif text-[52px] leading-[0.96] tracking-[-0.04em] text-[var(--color-trust)]">
                Listagem completa
              </h2>
            </div>

            <div className="inline-flex w-full border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] p-1 lg:w-auto">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`inline-flex flex-1 items-center justify-center gap-2 px-4 py-3 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 lg:min-w-36 ${
                  viewMode === "cards"
                    ? "bg-[var(--color-trust)] text-white"
                    : "text-[var(--color-trust)] hover:bg-[rgba(36,68,62,0.05)]"
                }`}
              >
                <LayoutGrid aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                Cards
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`inline-flex flex-1 items-center justify-center gap-2 px-4 py-3 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 lg:min-w-36 ${
                  viewMode === "list"
                    ? "bg-[var(--color-trust)] text-white"
                    : "text-[var(--color-trust)] hover:bg-[rgba(36,68,62,0.05)]"
                }`}
              >
                <List aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                Lista
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={`article-skeleton-${index}`}
                  className="flex min-h-[320px] flex-col border border-[rgba(36,68,62,0.08)] bg-white p-7 shadow-[0_12px_30px_rgba(15,23,42,0.05)]"
                >
                  <div className="h-4 w-40 animate-pulse bg-[rgba(36,68,62,0.08)]" />
                  <div className="mt-5 h-24 animate-pulse bg-[rgba(36,68,62,0.08)]" />
                  <div className="mt-5 flex-1 animate-pulse bg-[rgba(36,68,62,0.06)]" />
                </div>
              ))}
            </div>
          ) : isEmpty || error ? (
            <div className="mt-10 border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] px-6 py-12 text-center shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
              <p className="font-serif text-[34px] leading-[1.05] text-[var(--color-trust)]">
                Nenhum artigo encontrado.
              </p>
              <p className="mx-auto mt-4 max-w-[560px] text-[17px] leading-[1.7] text-[rgba(36,68,62,0.72)]">
                Ajuste a busca ou volte em breve para acompanhar novas publicações.
              </p>
            </div>
          ) : (
            <>
              {viewMode === "cards" ? (
                <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {articles.map((article) => (
                    <Link
                      key={article.slug}
                      href={articleCtaHref}
                      aria-label={`${articleCtaLabel} sobre ${article.title}`}
                      className="card-surface-warm-interactive group flex min-h-[320px] flex-col p-7"
                    >
                      <div className="flex flex-wrap gap-3 text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                        <span>{article.category}</span>
                        <span>{article.publishedAt}</span>
                      </div>

                      <h3 className="type-card-title mt-5 text-[var(--color-trust)]">
                        {article.title}
                      </h3>

                      <p className="type-card-body mt-5 flex-1 text-[rgba(36,68,62,0.72)]">
                        {article.excerpt}
                      </p>

                      <div className="mt-6 flex items-center justify-between gap-4">
                        <span className="type-action-label text-[var(--color-lightness)]">
                          {article.readTime}
                        </span>
                        <span className="action-base type-action-label action-text-warm">
                          {articleCtaLabel}
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                            strokeWidth={1.8}
                          />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="mt-10 border-t border-[rgba(36,68,62,0.08)]">
                  {articles.map((article) => (
                    <Link
                      key={article.slug}
                      href={articleCtaHref}
                      aria-label={`${articleCtaLabel} sobre ${article.title}`}
                      className="group grid gap-6 border-b border-[rgba(36,68,62,0.08)] py-8 lg:grid-cols-[minmax(0,1fr)_180px] lg:items-end"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap gap-3 text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                          <span>{article.category}</span>
                          <span>{article.publishedAt}</span>
                        </div>

                        <h3 className="mt-4 font-serif text-[38px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)]">
                          {article.title}
                        </h3>

                        <p className="mt-4 max-w-[760px] text-[17px] leading-[1.8] text-[rgba(36,68,62,0.72)]">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-end lg:justify-end">
                        <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-lightness)]">
                          {article.readTime}
                        </span>
                        <span className="action-base type-action-label action-text-warm">
                          {articleCtaLabel}
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                            strokeWidth={1.8}
                          />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {hasMore ? (
                <div className="mt-12 flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      void loadMore();
                    }}
                    disabled={isLoadingMore}
                    className="action-base type-action-label cta-primary-gold cursor-pointer"
                  >
                    {isLoadingMore ? "Carregando..." : "Mostrar mais"}
                  </button>
                </div>
              ) : (
                <div className="flex justify-center pt-8">
                  <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[rgba(36,68,62,0.48)]">
                    Fim dos artigos
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
