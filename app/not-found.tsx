import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-6 pb-20 pt-14 sm:px-10 lg:px-16">
      <p className="section-kicker-inline-label">Erro 404 • Navegação</p>
      <h1 className="type-section-title mt-5 max-w-[980px] text-[var(--color-trust)]">
        Esta página não foi encontrada.
      </h1>
      <p className="type-section-body mt-6 max-w-[760px] text-[var(--color-lightness)]">
        O conteúdo pode ter sido movido ou removido. Use os atalhos abaixo para seguir navegando.
      </p>

      <ul className="mt-12 border-y border-[var(--color-border)]">
        <li className="border-b border-[var(--color-border)] last:border-b-0">
          <Link
            href="/"
            className="group flex flex-col gap-5 py-8 transition-opacity duration-200 hover:opacity-90 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <h2 className="type-card-title text-[var(--color-trust)]">Página inicial</h2>
              <p className="type-card-body mt-3 max-w-[760px] text-[var(--color-lightness)]">
                Volte para a visão geral do site e acesse os principais conteúdos.
              </p>
            </div>
            <span className="type-action-label action-text-warm">Acessar ↗</span>
          </Link>
        </li>

        <li className="border-b border-[var(--color-border)] last:border-b-0">
          <Link
            href="/artigos"
            className="group flex flex-col gap-5 py-8 transition-opacity duration-200 hover:opacity-90 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <h2 className="type-card-title text-[var(--color-trust)]">Artigos</h2>
              <p className="type-card-body mt-3 max-w-[760px] text-[var(--color-lightness)]">
                Consulte publicações com análises jurídicas e orientações práticas.
              </p>
            </div>
            <span className="type-action-label action-text-warm">Ler artigos ↗</span>
          </Link>
        </li>

        <li className="last:border-b-0">
          <Link
            href="/contato"
            className="group flex flex-col gap-5 py-8 transition-opacity duration-200 hover:opacity-90 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <h2 className="type-card-title text-[var(--color-trust)]">Contato</h2>
              <p className="type-card-body mt-3 max-w-[760px] text-[var(--color-lightness)]">
                Entre em contato para esclarecer dúvidas e receber orientação direta.
              </p>
            </div>
            <span className="type-action-label action-text-warm">Entrar em contato ↗</span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
