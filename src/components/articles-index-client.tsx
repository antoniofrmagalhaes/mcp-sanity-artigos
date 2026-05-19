"use client";

import Link from "next/link";
import { ExternalLink, LayoutGrid, List, Search, X } from "lucide-react";
import { useDeferredValue, useRef, useState } from "react";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { type ArticlesResponse, useArticles } from "@/hooks/use-articles";
import "swiper/css";
import "swiper/css/pagination";

type ArticlesIndexClientProps = {
  initialData?: ArticlesResponse;
};

export default function ArticlesIndexClient({ initialData }: Readonly<ArticlesIndexClientProps>) {
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"cards" | "list">("cards");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const deferredQuery = useDeferredValue(query);
  const normalizedQuery = deferredQuery.trim().toLowerCase();
  const isSearching = query.trim().length > 0;
  const {
    featuredArticles,
    articles,
    total,
    isLoading,
    isLoadingMore,
    isEmpty,
    error,
    hasMore,
    loadMore,
  } = useArticles(normalizedQuery, initialData);

  return (
    <div className="bg-[var(--color-background)] pb-24 pt-[84px]">
      <section className="bg-[var(--color-dark-brown)] py-16 sm:py-18 md:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14">
            <div className="max-w-[760px]">
              <p className="type-kicker-centered text-left text-[var(--color-muted-gold)]">
                Conteúdo editorial
              </p>
              <h1 className="type-section-title mt-4 text-[var(--color-parchment)]">
                Leituras para entender seus direitos
              </h1>
              <p className="type-section-body mt-5 max-w-[680px] text-[rgba(245,240,232,0.78)]">
                Textos com linguagem clara e acessível para ajudar você a entender questões
                relacionadas ao direito de família, inventário, guarda, sucessão e planejamento
                patrimonial.
              </p>
            </div>

            <div className="border border-[rgba(245,240,232,0.18)] bg-[rgba(245,240,232,0.04)] p-6 shadow-[var(--card-shadow-md)] backdrop-blur-sm">
              <label className="block">
                <span className="type-action-label text-[var(--color-muted-gold)] [--type-action-label-tracking:0.22em]">
                  Buscar artigo
                </span>
                <div className="mt-3 flex items-center gap-3 border border-[rgba(245,240,232,0.22)] bg-[var(--color-parchment)] px-4 py-4">
                  <Search
                    aria-hidden="true"
                    className="h-4.5 w-4.5 shrink-0 text-[var(--color-kicker-contrast)]"
                    strokeWidth={1.8}
                  />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Ex.: inventário, sucessões, Nathália..."
                    className="type-paragraph-body w-full bg-transparent text-[var(--color-noir)] outline-none placeholder:text-[rgba(12,10,8,0.42)] [--type-paragraph-body-line-height:1.3] [--type-paragraph-body-size:0.9375rem]"
                  />
                  {query.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        searchInputRef.current?.focus();
                      }}
                      aria-label="Limpar busca"
                      title="Limpar busca"
                      className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center text-[rgba(12,10,8,0.58)] transition-colors duration-200 hover:text-[var(--color-noir)]"
                    >
                      <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                    </button>
                  ) : null}
                </div>
              </label>
              <p className="type-card-body mt-4 text-[rgba(245,240,232,0.72)] [--type-card-body-line-height:1.6] [--type-card-body-size:0.8125rem]">
                {total} artigo{total === 1 ? "" : "s"} publicado{total === 1 ? "" : "s"}.
              </p>
            </div>
          </div>
          <div className="mt-12 h-px w-full bg-[linear-gradient(90deg,var(--color-muted-gold),rgba(201,169,110,0))] md:mt-14" />
        </div>
      </section>

      <section className="py-16 sm:py-18 md:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1336px] px-4 sm:px-5 md:px-6 lg:px-10">
          {!isSearching ? (
            <div data-view="view-1">
              {isLoading ? (
                <article className="card-surface-document card-shadow-md grid gap-8 p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
                  <div className="max-w-[720px]">
                    <div className="h-4 w-44 animate-pulse bg-[rgba(160,128,93,0.35)]" />
                    <div className="mt-4 space-y-3">
                      <div className="h-11 w-full animate-pulse bg-[rgba(12,10,8,0.12)]" />
                      <div className="h-11 w-[94%] animate-pulse bg-[rgba(12,10,8,0.12)]" />
                      <div className="h-11 w-[86%] animate-pulse bg-[rgba(12,10,8,0.12)]" />
                      <div className="h-11 w-[74%] animate-pulse bg-[rgba(12,10,8,0.12)]" />
                    </div>
                    <div className="mt-6 space-y-3">
                      <div className="h-6 w-full animate-pulse bg-[rgba(12,10,8,0.08)]" />
                      <div className="h-6 w-[96%] animate-pulse bg-[rgba(12,10,8,0.08)]" />
                      <div className="h-6 w-[88%] animate-pulse bg-[rgba(12,10,8,0.08)]" />
                    </div>
                    <div className="mt-8 hidden h-11 w-56 animate-pulse bg-[rgba(12,10,8,0.8)] lg:block" />
                  </div>
                  <div className="flex items-end justify-start lg:justify-end">
                    <div className="card-shadow-md relative w-full max-w-none border border-[rgba(245,240,232,0.16)] bg-[var(--color-dark-brown)] p-6 lg:max-w-[360px]">
                      <div className="space-y-4 lg:hidden">
                        <div className="flex items-start justify-between gap-6">
                          <div className="w-[62%] space-y-3">
                            <div className="h-3 w-20 animate-pulse bg-[rgba(203,170,139,0.55)]" />
                            <div className="h-6 w-full animate-pulse bg-[rgba(247,244,239,0.2)]" />
                            <div className="h-6 w-[86%] animate-pulse bg-[rgba(247,244,239,0.2)]" />
                          </div>
                          <div className="w-[34%] space-y-3">
                            <div className="ml-auto h-3 w-24 animate-pulse bg-[rgba(203,170,139,0.55)]" />
                            <div className="ml-auto h-7 w-full animate-pulse bg-[rgba(247,244,239,0.26)]" />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="h-3 w-24 animate-pulse bg-[rgba(203,170,139,0.55)]" />
                          <div className="h-6 w-[58%] animate-pulse bg-[rgba(247,244,239,0.2)]" />
                        </div>
                      </div>
                      <div className="hidden space-y-6 lg:block">
                        <div className="space-y-3">
                          <div className="h-3 w-40 animate-pulse bg-[rgba(203,170,139,0.55)]" />
                          <div className="h-7 w-[92%] animate-pulse bg-[rgba(247,244,239,0.26)]" />
                        </div>
                        <div className="space-y-3">
                          <div className="h-3 w-20 animate-pulse bg-[rgba(203,170,139,0.55)]" />
                          <div className="h-6 w-full animate-pulse bg-[rgba(247,244,239,0.2)]" />
                          <div className="h-6 w-[86%] animate-pulse bg-[rgba(247,244,239,0.2)]" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end lg:hidden">
                    <div className="h-11 w-56 animate-pulse bg-[rgba(12,10,8,0.8)]" />
                  </div>
                </article>
              ) : featuredArticles.length > 0 ? (
                <Swiper
                  modules={[Pagination]}
                  slidesPerView={1}
                  spaceBetween={16}
                  pagination={{ clickable: true }}
                  className="article-swiper !pb-12"
                >
                  {featuredArticles.map((featuredArticle) => (
                    <SwiperSlide key={featuredArticle.id}>
                      <article className="card-surface-document card-shadow-md grid gap-8 p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
                        <div className="max-w-[720px]">
                          <p className="type-action-label text-[var(--color-kicker-contrast)] [--type-action-label-tracking:0.18em]">
                            Artigo em destaque
                          </p>
                          <h2 className="type-section-title mt-4 text-[var(--color-noir)] [--type-section-title-line-height:0.94] [--type-section-title-size:clamp(1.75rem,5.8vw,2.625rem)]">
                            {featuredArticle.title}
                          </h2>
                          <p className="type-section-body mt-5 text-[rgba(12,10,8,0.72)] [--type-section-body-line-height:1.7]">
                            {featuredArticle.excerpt}
                          </p>

                          <div className="mt-8 hidden lg:block">
                            <Link
                              href={`/artigos/${featuredArticle.slug}`}
                              className="action-base type-action-label cta-solid-dark shadow-[var(--button-shadow-sm)] active:shadow-none"
                            >
                              Ler artigo completo
                            </Link>
                          </div>
                        </div>

                        <div className="flex items-end justify-start lg:justify-end">
                          <div className="relative w-full max-w-none border border-[rgba(245,240,232,0.16)] bg-[var(--color-dark-brown)] p-6 shadow-[var(--card-shadow-md)] lg:max-w-[360px]">
                            <div className="type-paragraph-body space-y-4 text-[var(--color-parchment)] [--type-paragraph-body-line-height:1.5] lg:hidden">
                              <div className="flex items-start justify-between gap-6">
                                {featuredArticle.topics.length > 0 ? (
                                  <p className="max-w-[70%]">
                                    <span className="type-action-label block text-[var(--color-muted-gold)] [--type-action-label-tracking:0.18em]">
                                      Tema{featuredArticle.topics.length === 1 ? "" : "s"}
                                    </span>
                                    <span className="mt-1 block">
                                      {featuredArticle.topics.join(" • ")}
                                    </span>
                                  </p>
                                ) : (
                                  <span />
                                )}
                                <p className="text-right">
                                  <span className="type-action-label block text-[var(--color-muted-gold)] [--type-action-label-tracking:0.18em]">
                                    Autoria
                                  </span>
                                  <span className="mt-1 block">{featuredArticle.author.name}</span>
                                </p>
                              </div>
                              {featuredArticle.publicationLink ? (
                                <p>
                                  <span className="type-action-label block text-[var(--color-muted-gold)] [--type-action-label-tracking:0.18em]">
                                    Publicacao
                                  </span>
                                  <a
                                    href={featuredArticle.publicationLink.href}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="mt-1 block transition-opacity duration-200 hover:opacity-80"
                                  >
                                    {featuredArticle.publicationLink.title}
                                  </a>
                                </p>
                              ) : null}
                            </div>
                            <div className="type-paragraph-body hidden space-y-4 text-[var(--color-parchment)] [--type-paragraph-body-line-height:1.5] lg:block">
                              <p>
                                <span className="type-action-label block text-[var(--color-muted-gold)] [--type-action-label-tracking:0.18em]">
                                  Autoria
                                </span>
                                <span className="mt-1 block">{featuredArticle.author.name}</span>
                              </p>
                              {featuredArticle.publicationLink ? (
                                <p>
                                  <span className="type-action-label block text-[var(--color-muted-gold)] [--type-action-label-tracking:0.18em]">
                                    Publicacao
                                  </span>
                                  <a
                                    href={featuredArticle.publicationLink.href}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="mt-1 block transition-opacity duration-200 hover:opacity-80"
                                  >
                                    {featuredArticle.publicationLink.title}
                                  </a>
                                </p>
                              ) : null}
                              {featuredArticle.topics.length > 0 ? (
                                <p>
                                  <span className="type-action-label block text-[var(--color-muted-gold)] [--type-action-label-tracking:0.18em]">
                                    Tema{featuredArticle.topics.length === 1 ? "" : "s"}
                                  </span>
                                  <span className="mt-1 block">
                                    {featuredArticle.topics.join(" • ")}
                                  </span>
                                </p>
                              ) : null}
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-end lg:hidden">
                          <Link
                            href={`/artigos/${featuredArticle.slug}`}
                            className="action-base type-action-label cta-solid-dark mt-8 shadow-[var(--button-shadow-sm)] active:shadow-none"
                          >
                            Ler artigo completo
                          </Link>
                        </div>
                      </article>
                    </SwiperSlide>
                  ))}
                </Swiper>
              ) : null}

              <div className="mt-12 flex flex-col gap-6 md:mt-14 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="type-kicker-centered text-[var(--color-kicker-contrast)]">
                    Todos os artigos
                  </p>
                  <h2 className="type-section-title mt-4 text-[var(--color-noir)] [--type-section-title-line-height:0.96] [--type-section-title-size:clamp(1.875rem,6vw,3.25rem)] [--type-section-title-tracking:-0.04em]">
                    Artigos publicados
                  </h2>
                </div>

                <div className="card-surface-document card-shadow-md inline-flex w-auto self-end p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode("cards")}
                    aria-label="Visualizar em cards"
                    title="Visualizar em cards"
                    className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center transition-colors duration-200 ${
                      viewMode === "cards"
                        ? "bg-[var(--color-noir)] text-[var(--color-parchment)]"
                        : "text-[var(--color-noir)] hover:bg-[rgba(12,10,8,0.05)]"
                    }`}
                  >
                    <LayoutGrid aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    aria-label="Visualizar em lista"
                    title="Visualizar em lista"
                    className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center transition-colors duration-200 ${
                      viewMode === "list"
                        ? "bg-[var(--color-noir)] text-[var(--color-parchment)]"
                        : "text-[var(--color-noir)] hover:bg-[rgba(12,10,8,0.05)]"
                    }`}
                  >
                    <List aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
              </div>

              {isLoading ? (
                <div className="mt-18 grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div
                      key={`article-skeleton-${index}`}
                      className="card-surface-document card-shadow-md flex min-h-[320px] flex-col p-7"
                    >
                      <div className="h-4 w-36 animate-pulse bg-[rgba(160,128,93,0.35)]" />
                      <div className="mt-5 space-y-1.5">
                        <div className="h-7 w-full animate-pulse bg-[rgba(12,10,8,0.12)]" />
                        <div className="h-7 w-[92%] animate-pulse bg-[rgba(12,10,8,0.12)]" />
                        <div className="h-7 w-[84%] animate-pulse bg-[rgba(12,10,8,0.12)]" />
                        <div className="h-7 w-[70%] animate-pulse bg-[rgba(12,10,8,0.12)]" />
                      </div>
                      <div className="mt-5 flex-1">
                        <div className="h-6 w-[72%] animate-pulse bg-[rgba(12,10,8,0.08)]" />
                      </div>
                      <div className="mt-6 space-y-4">
                        <div className="h-4 w-[88%] animate-pulse bg-[rgba(12,10,8,0.14)]" />
                        <div className="h-4 w-24 animate-pulse bg-[rgba(160,128,93,0.4)]" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : isEmpty || error ? (
                <div className="card-surface-document card-shadow-md mt-18 px-6 pb-12 pt-16 text-center">
                  <p className="type-section-title text-[var(--color-noir)] [--type-section-title-line-height:1.05] [--type-section-title-size:clamp(1.75rem,5vw,2.125rem)]">
                    Nenhum artigo encontrado.
                  </p>
                  <p className="type-section-body mx-auto mt-4 max-w-[560px] text-[rgba(12,10,8,0.72)] [--type-section-body-line-height:1.7] [--type-section-body-size:clamp(1rem,1.7vw,1.0625rem)]">
                    Ajuste a busca ou volte em breve para acompanhar novas publicações.
                  </p>
                </div>
              ) : (
                <>
                  {viewMode === "cards" ? (
                    <div className="mt-18 grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
                      {articles.map((article) => (
                        <Link
                          key={article.slug}
                          href={`/artigos/${article.slug}`}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="card-surface-document-interactive card-shadow-md flex min-h-[320px] flex-col p-7"
                        >
                          {article.topics.length > 0 ? (
                            <div>
                              {article.topics.length <= 1 ? (
                                <p className="type-card-body text-[rgba(12,10,8,0.72)]">
                                  {article.topics[0]}
                                </p>
                              ) : (
                                <p className="type-card-body text-[rgba(12,10,8,0.72)]">
                                  {article.topics[0]}{" "}
                                  <span className="font-medium text-[var(--color-kicker-contrast)]">
                                    +{article.topics.length - 1}
                                  </span>
                                </p>
                              )}
                            </div>
                          ) : null}

                          <h3
                            title={article.title}
                            className="type-card-title mt-5 overflow-hidden text-[var(--color-noir)] [--type-card-title-size:clamp(1.125rem,2.6vw,1.375rem)] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:4]"
                          >
                            {article.title}
                          </h3>

                          <div className="flex-1" />

                          <div className="mt-6 space-y-4">
                            <p className="type-action-label text-[rgba(12,10,8,0.56)] [--type-action-label-tracking:0.14em]">
                              {article.author.name}
                            </p>
                            <p className="action-base type-action-label action-text-contrast inline-flex items-center gap-2">
                              Ler artigo
                              <ExternalLink
                                aria-hidden="true"
                                className="h-3.5 w-3.5"
                                strokeWidth={1.8}
                              />
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-18 border-t border-[rgba(12,10,8,0.1)]">
                      {articles.map((article) => (
                        <Link
                          key={article.slug}
                          href={`/artigos/${article.slug}`}
                          className="group block border-b border-[rgba(12,10,8,0.1)] py-8 opacity-[0.9] transition-all duration-200 hover:opacity-100"
                        >
                          <div className="min-w-0">
                            <div className="type-action-label flex flex-wrap gap-3 text-[var(--color-kicker-contrast)] [--type-action-label-tracking:0.18em]">
                              <span>{article.topics.join(" • ")}</span>
                            </div>

                            <h3 className="type-section-title mt-4 text-[var(--color-noir)] transition-[text-decoration-color] duration-200 group-hover:underline [--type-section-title-line-height:0.98] [--type-section-title-size:clamp(1.5rem,4.8vw,2.375rem)] [--type-section-title-tracking:-0.04em]">
                              {article.title}
                            </h3>

                            <p className="type-section-body mt-4 max-w-[760px] text-[rgba(12,10,8,0.72)] [--type-section-body-line-height:1.8] [--type-section-body-size:clamp(1rem,1.7vw,1.0625rem)]">
                              {article.excerpt}
                            </p>

                            <div className="mt-6 flex items-end justify-between gap-4">
                              <div className="space-y-3 text-left">
                                <span className="type-action-label block text-[rgba(12,10,8,0.56)] [--type-action-label-tracking:0.14em]">
                                  {article.author.name}
                                </span>
                                <span className="type-action-label block text-[var(--color-kicker-contrast)] [--type-action-label-tracking:0.18em]">
                                  {article.publishedAt}
                                </span>
                              </div>
                              <span className="action-base type-action-label action-text-contrast">
                                Ler artigo
                              </span>
                            </div>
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
                        className="action-base type-action-label action-text-contrast cursor-pointer [--type-action-label-tracking:0.22em] disabled:pointer-events-none disabled:opacity-60"
                      >
                        {isLoadingMore ? "Carregando..." : "Mostrar mais"}
                      </button>
                    </div>
                  ) : (
                    <div className="flex justify-center pt-16">
                      <p className="type-action-label text-[var(--color-kicker-contrast)] [--type-action-label-tracking:0.22em]">
                        Fim dos artigos
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          ) : (
            <div data-view="view-2">
              <div>
                <p className="type-kicker-centered text-[var(--color-kicker-contrast)]">
                  Resultado da busca
                </p>
                <h2 className="type-section-title mt-4 text-[var(--color-noir)] [--type-section-title-line-height:0.96] [--type-section-title-size:clamp(1.875rem,6vw,3.25rem)] [--type-section-title-tracking:-0.04em]">
                  Artigos encontrados
                </h2>
              </div>

              {isLoading ? (
                <div className="mt-18 border-t border-[rgba(12,10,8,0.1)]">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={`search-skeleton-${index}`}
                      className="grid gap-6 border-b border-[rgba(12,10,8,0.1)] py-8 lg:grid-cols-[minmax(0,1fr)_220px]"
                    >
                      <div className="min-w-0">
                        <div className="h-3 w-40 animate-pulse bg-[rgba(12,10,8,0.08)]" />
                        <div className="mt-4 h-10 animate-pulse bg-[rgba(12,10,8,0.08)]" />
                        <div className="mt-4 h-16 max-w-[760px] animate-pulse bg-[rgba(12,10,8,0.06)]" />
                      </div>
                      <div className="h-8 w-32 animate-pulse justify-self-start lg:justify-self-end" />
                    </div>
                  ))}
                </div>
              ) : isEmpty || error ? (
                <div className="card-surface-document card-shadow-md mt-18 px-6 pb-12 pt-16 text-center">
                  <p className="type-section-title text-[var(--color-noir)] [--type-section-title-line-height:1.05] [--type-section-title-size:clamp(1.75rem,5vw,2.125rem)]">
                    Nenhum artigo encontrado.
                  </p>
                  <p className="type-section-body mx-auto mt-4 max-w-[560px] text-[rgba(12,10,8,0.72)] [--type-section-body-line-height:1.7] [--type-section-body-size:clamp(1rem,1.7vw,1.0625rem)]">
                    A busca considera temas e trechos do conteúdo. Tente outro termo.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mt-18 border-t border-[rgba(12,10,8,0.1)]">
                    {articles.map((article) => (
                      <Link
                        key={article.slug}
                        href={`/artigos/${article.slug}`}
                        className="group block border-b border-[rgba(12,10,8,0.1)] py-8 opacity-[0.9] transition-all duration-200 hover:opacity-100"
                      >
                        <div className="min-w-0">
                          <div className="type-action-label flex flex-wrap gap-3 text-[var(--color-kicker-contrast)] [--type-action-label-tracking:0.18em]">
                            <span>{article.topics.join(" • ")}</span>
                          </div>

                          <h3 className="type-section-title mt-4 text-[var(--color-noir)] transition-[text-decoration-color] duration-200 group-hover:underline [--type-section-title-line-height:0.98] [--type-section-title-size:clamp(1.5rem,4.8vw,2.375rem)] [--type-section-title-tracking:-0.04em]">
                            {article.title}
                          </h3>

                          <p className="type-section-body mt-4 max-w-[760px] text-[rgba(12,10,8,0.72)] [--type-section-body-line-height:1.8] [--type-section-body-size:clamp(1rem,1.7vw,1.0625rem)]">
                            {article.excerpt}
                          </p>

                          <div className="mt-6 flex items-end justify-between gap-4">
                            <div className="space-y-3 text-left">
                              <span className="type-action-label block text-[rgba(12,10,8,0.56)] [--type-action-label-tracking:0.14em]">
                                {article.author.name}
                              </span>
                              <span className="type-action-label block text-[var(--color-kicker-contrast)] [--type-action-label-tracking:0.18em]">
                                {article.publishedAt}
                              </span>
                            </div>
                            <span className="action-base type-action-label action-text-contrast">
                              Ler artigo
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {hasMore ? (
                    <div className="mt-12 flex justify-center">
                      <button
                        type="button"
                        onClick={() => {
                          void loadMore();
                        }}
                        disabled={isLoadingMore}
                        className="action-base type-action-label action-text-contrast cursor-pointer [--type-action-label-tracking:0.22em] disabled:pointer-events-none disabled:opacity-60"
                      >
                        {isLoadingMore ? "Carregando..." : "Mostrar mais"}
                      </button>
                    </div>
                  ) : (
                    <div className="flex justify-center pt-16">
                      <p className="type-action-label text-[var(--color-kicker-contrast)] [--type-action-label-tracking:0.22em]">
                        Fim dos resultados
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
