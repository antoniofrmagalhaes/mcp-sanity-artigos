const bottomCards = [
  {
    title: "Prioridade na Resolução de Demandas",
    description:
      "Entendemos a sua necessidade e temos o compromisso de atender à sua solicitação, prezando a qualidade e eficiência",
  },
  {
    title: "Centralização de Serviços",
    description:
      "Elaboramos o plano estratégico e conduzimos todas as etapas de execução para entregar resultado",
  },
  {
    title: "Economia de Tempo",
    description:
      "Equipe cuida de todas as etapas jurídicas, desde o planejamento até a execução. Você não gasta seu tempo, fazemos por você.",
  },
];

export default function AsymmetricServiceGridSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-3 lg:grid-cols-[40%_60%]">
          <article className="min-h-[274px] border border-[rgba(36,68,62,0.08)] bg-[#eff8fb] px-5 py-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] lg:px-6 lg:py-8">
            <div className="flex h-full max-w-[290px] flex-col justify-end">
              <h2 className="font-serif text-[36px] leading-[0.95] tracking-[-0.04em] text-[var(--color-trust)]">
                Disponibilidade para contato
              </h2>

              <p className="mt-4 text-[15px] leading-[1.28] text-[rgba(36,68,62,0.74)]">
                Atendimento personalizado, adaptado às suas demandas
                específicas. Atendimento flexível para casos de urgências e
                imprevistos.
              </p>
            </div>
          </article>

          <article className="relative min-h-[274px] overflow-hidden bg-[var(--color-trust)] px-5 py-6 lg:px-9 lg:py-7">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_36%),linear-gradient(180deg,rgba(5,33,38,0.1),rgba(5,33,38,0.1))]" />
            <div className="relative max-w-[560px]">
              <p className="text-[14px] font-medium uppercase tracking-[0.28em] text-[#d6b287]">
                O que oferecemos?
              </p>

              <h2 className="mt-3 max-w-[560px] font-serif text-[62px] leading-[0.9] tracking-[-0.05em] text-[#f7f4ef]">
                Conveniência e disponibilidade: Serviços jurídicos sob medida
                para você
              </h2>
            </div>
          </article>
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          {bottomCards.map((card) => (
            <article
              key={card.title}
              className="min-h-[242px] border border-[rgba(36,68,62,0.08)] bg-[#eff8fb] px-5 py-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] lg:px-6 lg:py-8"
            >
              <div className="flex h-full max-w-[290px] flex-col justify-end">
                <h3 className="font-serif text-[35px] leading-[0.95] tracking-[-0.04em] text-[var(--color-trust)]">
                  {card.title}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.28] text-[rgba(36,68,62,0.74)]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
