import { CircleAlert, HandCoins, HousePlus, Link2 } from "lucide-react";

const items = [
  {
    title: "Afaste-se dos riscos do Brasil",
    description: "Esteja exposto a uma economia forte.",
    icon: CircleAlert,
  },
  {
    title: "Liberdade para organizar a sucessão",
    description: "Não precisa seguir a regra da legítima e disponível do Brasil.",
    icon: Link2,
  },
  {
    title: "Esteja exposto à economia e moeda forte",
    description:
      "Estabilidade econômica e investimentos em moeda forte aumentam a rentabilidade e seu patrimônio",
    icon: HandCoins,
  },
  {
    title: "Proteja seu núcleo familiar",
    description:
      "De novos casamentos ou divórcios de qualquer membros da família",
    icon: HousePlus,
  },
];

export default function FeatureCardsSection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="text-[14px] font-medium uppercase tracking-[0.28em] text-[var(--color-humanity)]">
            Afaste-se dos riscos do Brasil
          </p>

          <h2 className="mt-4 font-serif text-[62px] leading-[0.95] tracking-[-0.04em] text-black">
            Vantagens de ter estruturas internacionais
          </h2>
        </div>

        <div className="mt-14 grid gap-3 lg:grid-cols-4">
          {items.map(({ description, icon: Icon, title }) => (
            <article
              key={title}
              className="min-h-[250px] border border-[rgba(36,68,62,0.08)] bg-white px-5 py-6 shadow-[0_10px_26px_rgba(15,23,42,0.08)]"
            >
              <Icon
                className="h-11 w-11 text-[var(--color-humanity)]"
                strokeWidth={1.5}
              />

              <h3 className="mt-9 max-w-[210px] font-serif text-[23px] leading-[0.98] tracking-[-0.03em] text-black">
                {title}
              </h3>

              <p className="mt-3 max-w-[220px] text-[14px] leading-[1.35] text-[rgba(0,0,0,0.58)]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
