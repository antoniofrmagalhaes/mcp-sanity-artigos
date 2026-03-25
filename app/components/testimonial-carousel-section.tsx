'use client';

import { Quote, Star } from "lucide-react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Mariana T.",
    role: "Empresária",
    content:
      "Recebi um atendimento extremamente cuidadoso e estratégico. O processo foi conduzido com clareza do início ao fim, e isso trouxe tranquilidade para tomar decisões importantes.",
  },
  {
    name: "Renato A.",
    role: "Investidor",
    content:
      "A assessoria foi objetiva, sofisticada e muito bem estruturada. Minha demanda exigia precisão técnica e senti segurança em cada etapa do trabalho.",
  },
  {
    name: "Patrícia S.",
    role: "Executiva",
    content:
      "O diferencial está na disponibilidade e na forma como tudo é explicado. Não foi apenas um serviço jurídico, foi uma condução estratégica de confiança.",
  },
  {
    name: "Fernando M.",
    role: "Empresário",
    content:
      "A equipe conseguiu organizar um cenário complexo de forma simples para mim. O atendimento foi ágil, elegante e sempre muito atento aos detalhes.",
  },
  {
    name: "Camila R.",
    role: "Médica",
    content:
      "Fiquei impressionada com o padrão de comunicação e com a sensação de acompanhamento próximo. Tudo foi tratado com seriedade e muita sensibilidade.",
  },
  {
    name: "Gustavo L.",
    role: "Diretor financeiro",
    content:
      "Precisávamos de uma condução jurídica que unisse técnica e agilidade. O resultado foi excelente, com organização impecável e respostas muito rápidas.",
  },
];

export default function TestimonialCarouselSection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-[14px] font-medium uppercase tracking-[0.32em] text-[var(--color-humanity)]">
            Depoimentos
          </p>
          <h2 className="mt-4 font-serif text-[62px] leading-[0.94] tracking-[-0.05em] text-[var(--color-trust)]">
            Confiança construída em cada atendimento
          </h2>
          <p className="mx-auto mt-5 max-w-[680px] text-[18px] leading-[1.65] text-[rgba(36,68,62,0.72)]">
            Experiências reais de clientes que buscaram condução jurídica com
            clareza, estratégia e atenção aos detalhes.
          </p>
        </div>

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1.1}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2.1, spaceBetween: 24 },
              1200: { slidesPerView: 2, spaceBetween: 24 },
            }}
            className="testimonial-swiper !pb-14"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.name}>
                <article className="flex h-full min-h-[360px] flex-col border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] p-7 shadow-[0_16px_36px_rgba(15,23,42,0.06)]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[20px] font-semibold leading-none text-[var(--color-trust)]">
                        {testimonial.name}
                      </p>
                      <p className="mt-2 text-[13px] uppercase tracking-[0.16em] text-[var(--color-humanity)]">
                        {testimonial.role}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center border border-[rgba(160,128,93,0.28)] bg-[rgba(203,170,139,0.12)] text-[var(--color-elegance)]">
                      <Quote className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                  </div>

                  <div className="mt-8 flex items-center gap-1 text-[#d6b287]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-4.5 w-4.5 fill-current"
                        strokeWidth={1.7}
                      />
                    ))}
                    <span className="ml-2 text-[13px] font-medium tracking-[0.08em] text-[var(--color-lightness)]">
                      5/5
                    </span>
                  </div>

                  <p className="mt-8 flex-1 text-[17px] leading-[1.75] text-[rgba(36,68,62,0.76)]">
                    “{testimonial.content}”
                  </p>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
