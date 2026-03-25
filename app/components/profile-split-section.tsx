import Image from "next/image";

export default function ProfileSplitSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid w-full max-w-[1280px] items-start gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10">
        <div className="max-w-[560px]">
          <h2 className="font-serif text-[64px] leading-[0.92] tracking-[-0.05em] text-black">
            Carlos Gonzalez
          </h2>

          <p className="mt-1 text-[13px] uppercase tracking-[0.28em] text-[var(--color-humanity)]">
            Trusted Advisor | Advogado
          </p>

          <p className="mt-4 max-w-[560px] text-[21px] leading-[1.35] text-[rgba(0,0,0,0.88)]">
            Advogado especialista em Planejamento Patrimonial e Sucessório.
            Graduado em Direito e Pósgraduado em Direito Tributário. Membro
            efetivo da Comissão Internacional Planejamento Patrimonial da ABA -
            Associação Brasileira de Advogados.
          </p>

          <div className="mt-8 space-y-5 text-[15px] leading-[1.35] text-[rgba(0,0,0,0.6)]">
            <p>
              Criação estratégica de estruturas offshore (Trusts, Foundation
              Companies e Offshores) para proteção e sucessão patrimonial
              envolvendo alto valor em diversas jurisdições.
            </p>

            <p>
              Experiência com planejamento e estruturação jurídica patrimonial
              nacional e internacional, bem como assessoramento de operações no
              mercado financeiro e de investimentos, incluindo renda fixa,
              ações, derivativos câmbio, Cessão de Uso (royalties)
            </p>

            <p>
              Elaboração de contratos empresariais, bem como contratos
              societários para constituição, alteração e extinção de empresas,
              reorganização societária, acordo de sócios/acionistas,
              governança e sucessão familiar.
            </p>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[460px] overflow-hidden bg-[#d7dde1]">
            <Image
              src="/placeholder-square.svg"
              alt="Retrato profissional"
              width={920}
              height={1108}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
