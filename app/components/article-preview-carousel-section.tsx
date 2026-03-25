'use client';

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

const articles = [
  {
    slug: "planejamento-patrimonial-internacional",
    category: "Planejamento patrimonial",
    title: "Como estruturar a proteção patrimonial com visão internacional",
    excerpt:
      "Entenda os principais critérios para organizar patrimônio com segurança jurídica, previsibilidade e estratégia de longo prazo.",
  },
  {
    slug: "sucessao-familiar-sem-conflitos",
    category: "Sucessão familiar",
    title: "Caminhos para uma sucessão familiar mais clara e menos conflituosa",
    excerpt:
      "Uma boa estrutura sucessória reduz atritos, preserva patrimônio e dá clareza para decisões relevantes da família.",
  },
  {
    slug: "holdings-e-governanca",
    category: "Estrutura societária",
    title: "Holdings, governança e organização jurídica para decisões mais seguras",
    excerpt:
      "Veja como alinhar governança, contratos e estratégia patrimonial em uma estrutura mais eficiente e controlada.",
  },
  {
    slug: "protecao-patrimonial-empresarial",
    category: "Empresarial",
    title: "Proteção patrimonial empresarial: o que revisar antes de crescer",
    excerpt:
      "Expandir com segurança exige olhar para riscos societários, instrumentos contratuais e desenho patrimonial adequado.",
  },
  {
    slug: "contratos-que-previnem-litigos",
    category: "Contratos",
    title: "Contratos bem estruturados como ferramenta real de prevenção de litígios",
    excerpt:
      "Mais do que formalidade, contratos consistentes reduzem ruído operacional e fortalecem relações negociais.",
  },
  {
    slug: "atendimento-juridico-estrategico",
    category: "Estratégia jurídica",
    title: "O valor de um atendimento jurídico estratégico desde o primeiro contato",
    excerpt:
      "Clareza, disponibilidade e visão de negócio mudam a qualidade da condução jurídica e o resultado para o cliente.",
  },
];

export default function ArticlePreviewCarouselSection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[760px]">
            <p className="text-[14px] font-medium uppercase tracking-[0.32em] text-[var(--color-humanity)]">
              Artigos
            </p>
            <h2 className="mt-4 font-serif text-[62px] leading-[0.94] tracking-[-0.05em] text-[var(--color-trust)]">
              Conteúdos para orientar decisões com mais clareza
            </h2>
            <p className="mt-5 max-w-[640px] text-[18px] leading-[1.65] text-[rgba(36,68,62,0.72)]">
              Uma seleção de leituras objetivas sobre patrimônio, sucessão,
              estrutura jurídica e prevenção de riscos.
            </p>
          </div>

          <Link
            href="/artigos/artigo-exemplo"
            className="inline-flex items-center gap-2 self-start border border-[rgba(160,128,93,0.44)] px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-colors duration-200 hover:bg-[rgba(203,170,139,0.12)]"
          >
            Ver todos
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </div>

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1.1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2.1, spaceBetween: 24 },
              1200: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="article-swiper !pb-14"
          >
            {articles.map((article) => (
              <SwiperSlide key={article.slug}>
                <article className="flex h-full min-h-[468px] flex-col border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] shadow-[0_16px_36px_rgba(15,23,42,0.06)]">
                  <div className="aspect-square w-full border-b border-[rgba(36,68,62,0.08)] bg-[linear-gradient(180deg,rgba(203,170,139,0.14),rgba(203,170,139,0.04))] p-6">
                    <div className="flex h-full items-center justify-center border border-[rgba(160,128,93,0.24)] bg-[rgba(255,255,255,0.56)]">
                      <Image
                        src="/placeholder-square.svg"
                        alt=""
                        width={1200}
                        height={1200}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--color-humanity)]">
                      {article.category}
                    </p>

                    <h3 className="mt-4 font-serif text-[34px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)]">
                      {article.title}
                    </h3>

                    <p className="mt-5 flex-1 text-[16px] leading-[1.7] text-[rgba(36,68,62,0.72)]">
                      {article.excerpt}
                    </p>

                    <Link
                      href={`/artigos/${article.slug}`}
                      className="mt-8 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--color-elegance)] transition-opacity duration-200 hover:opacity-80"
                    >
                      Leia mais
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                    </Link>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
