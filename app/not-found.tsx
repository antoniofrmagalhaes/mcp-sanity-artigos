import Link from "next/link";

const usefulLinks = [
  {
    href: "/artigos",
    title: "Artigos",
    description: "Conteúdo jurídico e publicações recentes.",
  },
  {
    href: "/servicos",
    title: "Serviços",
    description: "Áreas de atuação e formatos de atendimento.",
  },
  {
    href: "/agendar-consulta",
    title: "Agendar consulta",
    description: "Inicie o contato com uma solicitação de atendimento.",
  },
];

export default function NotFound() {
  return (
    <section className="min-h-[calc(100dvh-84px)] px-4 pb-16 pt-[calc(84px+4rem)] sm:px-5 sm:pb-18 sm:pt-[calc(84px+4.5rem)] md:px-6 md:pb-20 md:pt-[calc(84px+5rem)] lg:px-10 lg:pb-24 lg:pt-[calc(84px+6rem)]">
      <div className="mx-auto grid w-full max-w-[1336px] gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(360px,0.58fr)] lg:items-end lg:gap-14">
        <div>
          <p className="type-kicker-centered text-left text-[var(--color-kicker-contrast)]">404</p>
          <h1 className="type-section-title mt-4 max-w-[760px] text-[var(--color-noir)]">
            Esta página não foi encontrada.
          </h1>
          <p className="type-section-body mt-5 max-w-[620px] text-[rgba(12,10,8,0.72)]">
            O conteúdo pode ter sido movido ou removido. Use os atalhos abaixo para seguir navegando
            pelo site.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/"
              className="action-base cta-solid-dark type-action-label button-shadow-pressable w-full px-8 py-4 sm:w-fit"
            >
              Ir para a página inicial
            </Link>
            <Link
              href="/contato"
              className="action-base cta-outline-contrast type-action-label button-shadow-pressable w-full px-8 py-4 sm:w-fit"
            >
              Fale conosco
            </Link>
          </div>
        </div>

        <div>
          <p className="type-kicker-centered text-left text-[var(--color-kicker-contrast)]">
            Acessos úteis
          </p>
          <ul className="mt-5 space-y-3">
            {usefulLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="card-surface-document-interactive group block px-5 py-5 text-[var(--color-noir)]"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span>
                      <span className="type-card-title block text-[var(--color-noir)] [--type-card-title-size:clamp(1.25rem,2.2vw,1.5rem)]">
                        {item.title}
                      </span>
                      <span className="type-card-body mt-3 block text-[rgba(12,10,8,0.72)]">
                        {item.description}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="type-action-label mt-1 shrink-0 text-[var(--color-kicker-contrast)] transition-transform duration-200 group-hover:translate-x-1"
                    >
                      Abrir
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
