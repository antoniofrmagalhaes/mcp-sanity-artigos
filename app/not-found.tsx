import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto w-full max-w-[1120px] px-6 pb-20 pt-14 sm:px-10 lg:px-14">
      <p className="section-kicker-inline-label">404</p>
      <h1 className="type-section-title mt-5 max-w-[920px] text-[var(--color-trust)]">
        Esta página não foi encontrada.
      </h1>
      <p className="type-section-body mt-6 max-w-[720px] text-[var(--color-lightness)]">
        O conteúdo pode ter sido movido ou removido. Use os atalhos abaixo para seguir navegando.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Link href="/" className="action-base cta-solid-dark type-action-label w-fit">
          Ir para a página inicial
        </Link>
        <Link href="/contato" className="action-base type-action-label action-text-warm">
          Fale conosco
        </Link>
      </div>

      <div className="mt-14">
        <h2 className="type-action-label text-[var(--color-elegance)]">Acessos úteis</h2>
        <ul className="mt-5 border-y border-[var(--color-border)]">
          <li className="border-b border-[var(--color-border)] last:border-b-0">
            <Link
              href="/artigos"
              className="group flex items-center justify-between gap-4 py-6 transition-opacity duration-200 hover:opacity-90"
            >
              <div>
                <p className="type-card-title text-[var(--color-trust)]">Artigos</p>
                <p className="type-card-body mt-2 text-[var(--color-lightness)]">
                  Conteúdo jurídico e publicações recentes.
                </p>
              </div>
              <span className="type-action-label action-text-warm whitespace-nowrap">Abrir ↗</span>
            </Link>
          </li>

          <li className="border-b border-[var(--color-border)] last:border-b-0">
            <Link
              href="/servicos"
              className="group flex items-center justify-between gap-4 py-6 transition-opacity duration-200 hover:opacity-90"
            >
              <div>
                <p className="type-card-title text-[var(--color-trust)]">Serviços</p>
                <p className="type-card-body mt-2 text-[var(--color-lightness)]">
                  Áreas de atuação e formatos de atendimento.
                </p>
              </div>
              <span className="type-action-label action-text-warm whitespace-nowrap">Abrir ↗</span>
            </Link>
          </li>

          <li className="last:border-b-0">
            <Link
              href="/agendar-consulta"
              className="group flex items-center justify-between gap-4 py-6 transition-opacity duration-200 hover:opacity-90"
            >
              <div>
                <p className="type-card-title text-[var(--color-trust)]">Agendar consulta</p>
                <p className="type-card-body mt-2 text-[var(--color-lightness)]">
                  Inicie o contato com uma solicitação de atendimento.
                </p>
              </div>
              <span className="type-action-label action-text-warm whitespace-nowrap">Abrir ↗</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
