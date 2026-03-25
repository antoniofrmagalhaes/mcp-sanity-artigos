import Link from "next/link";
import { notFound } from "next/navigation";
import { articleList, getArticleBySlug } from "../../content/articles-content";

type ArticlePageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export function generateStaticParams() {
  return articleList.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articleList.filter((item) => item.slug !== article.slug);

  return (
    <div className="bg-white pb-24">
      <section className="bg-[var(--color-trust)]">
        <div className="mx-auto w-full max-w-[1280px] px-6 py-18 lg:px-10 lg:py-20">
          <Link
            href="/artigos"
            className="inline-flex items-center text-[13px] font-medium uppercase tracking-[0.14em] text-[#d8b68a] transition-opacity duration-200 hover:opacity-80"
          >
            Voltar para artigos
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div className="max-w-[620px]">
              <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-[#d8b68a]">
                {article.category}
              </p>
              <h1 className="mt-4 font-serif text-[66px] leading-[0.92] tracking-[-0.05em] text-[#f7f4ef]">
                {article.title}
              </h1>
              <p className="mt-6 text-[19px] leading-[1.7] text-[rgba(247,244,239,0.78)]">
                {article.excerpt}
              </p>
            </div>

            <div className="grid gap-5 border border-white/10 bg-[rgba(247,244,239,0.06)] p-6 text-[#f7f4ef] backdrop-blur-sm sm:grid-cols-3">
              <MetaItem label="Autoria" value={article.author.name} />
              <MetaItem label="Publicação" value={article.publishedAt} />
              <MetaItem label="Leitura" value={article.readTime} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 py-16 lg:grid-cols-[minmax(0,760px)_320px] lg:px-10">
        <article className="min-w-0">
          <div
            className="mb-12 min-h-[420px] w-full border border-[rgba(36,68,62,0.08)] bg-cover bg-center shadow-[0_18px_44px_rgba(15,23,42,0.08)]"
            style={{ backgroundImage: `url('${article.coverImage}')` }}
          />

          <div className="prose prose-neutral max-w-none">
            <p className="text-[20px] leading-[1.9] text-[rgba(36,68,62,0.82)]">
              Quando uma família precisa iniciar um inventário, a primeira dúvida
              quase sempre é prática: existe um caminho mais rápido, mais seguro
              e menos desgastante? A resposta depende do contexto. Em muitos
              casos, a diferença entre um procedimento tranquilo e um processo
              prolongado está menos no nome da via escolhida e mais na
              organização prévia dos documentos, na clareza sobre os bens e na
              capacidade de alinhamento entre os herdeiros.
            </p>

            <p className="mt-7 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              Antes de pensar no procedimento em si, vale revisar a situação da
              família, o regime patrimonial, a existência de testamento e a
              natureza dos bens deixados. Em cenários assim, conteúdos de apoio
              como{" "}
              <Link
                href="/artigos/planejamento-sucessorio-para-familias"
                className="font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
              >
                planejamento sucessório para famílias
              </Link>{" "}
              ajudam a entender por que decisões antecipadas reduzem conflito e
              custo emocional.
            </p>

            <p className="mt-7 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              O inventário extrajudicial costuma ser o primeiro caminho avaliado
              porque tende a ser mais célere. Ele é formalizado em cartório, mas
              isso não significa simplicidade automática. Ainda há exigências
              documentais, análise de regularidade dos bens, cálculo de tributos
              e construção de um consenso mínimo entre os envolvidos.
            </p>

            <h2 className="mt-14 font-serif text-[46px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)]">
              Quando o inventário extrajudicial costuma ser viável
            </h2>

            <p className="mt-6 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              Em linhas gerais, o caminho extrajudicial funciona melhor quando
              existe alinhamento suficiente entre os herdeiros e quando a
              situação patrimonial pode ser documentada com precisão. Ele não é
              apenas um atalho burocrático; é uma via que exige preparação.
            </p>

            <ul className="mt-7 space-y-4 border-l border-[rgba(203,170,139,0.65)] pl-6 text-[18px] leading-[1.8] text-[rgba(36,68,62,0.76)]">
              <li>Todos os interessados precisam estar adequadamente representados.</li>
              <li>Os bens devem estar identificados e, idealmente, regularizados.</li>
              <li>As informações fiscais precisam ser compatíveis com a partilha.</li>
              <li>O acordo entre os herdeiros deve ser real, e não apenas aparente.</li>
            </ul>

            <p className="mt-7 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              Mesmo quando esses pontos parecem resolvidos, vale verificar se
              existe algum detalhe que possa deslocar a discussão para o
              Judiciário. Um imóvel sem matrícula atualizada, uma divergência
              sobre valores ou uma suspeita de desequilíbrio na partilha já
              alteram o cenário com rapidez.
            </p>

            <p className="mt-7 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              Se a sua dúvida também envolve patrimônio construído durante o
              casamento, este conteúdo conversa diretamente com temas tratados em{" "}
              <Link
                href="/artigos/partilha-de-bens-no-divorcio"
                className="font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
              >
                partilha de bens no divórcio
              </Link>
              , porque a lógica patrimonial do casal frequentemente impacta a
              sucessão.
            </p>

            <h2 className="mt-14 font-serif text-[46px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)]">
              Quando o inventário judicial se torna necessário
            </h2>

            <p className="mt-6 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              O inventário judicial entra em cena quando há conflito, dúvida
              jurídica relevante, necessidade de intervenção judicial ou alguma
              limitação prática que impede a formalização em cartório. Em muitos
              casos, a via judicial não é uma derrota do planejamento; ela é
              simplesmente o ambiente adequado para lidar com questões que
              precisam de decisão formal.
            </p>

            <ol className="mt-7 space-y-4 text-[18px] leading-[1.8] text-[rgba(36,68,62,0.76)]">
              <li>
                Divergência entre herdeiros sobre bens, valores ou critérios de
                divisão.
              </li>
              <li>
                Existência de testamento com pontos que exigem controle judicial.
              </li>
              <li>
                Necessidade de produzir prova sobre patrimônio, dívidas ou atos
                anteriores ao falecimento.
              </li>
              <li>
                Situações em que o consenso familiar é improvável no curto prazo.
              </li>
            </ol>

            <p className="mt-7 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              O erro mais comum é tratar o inventário judicial como sinônimo de
              litígio inevitável. Muitas vezes, ele serve para organizar a
              sucessão, dar previsibilidade processual e criar um espaço técnico
              para negociação com menos ruído. Ainda assim, quanto mais cedo o
              caso é estruturado, melhor tende a ser a condução.
            </p>

            <div className="mt-10 border border-[rgba(160,128,93,0.32)] bg-[#fbfaf7] px-6 py-6">
              <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                Leitura complementar
              </p>
              <p className="mt-4 text-[17px] leading-[1.75] text-[rgba(36,68,62,0.76)]">
                Se o inventário envolve filhos menores e arranjos familiares já
                delicados, vale ler também{" "}
                <Link
                  href="/artigos/como-funciona-a-guarda-dos-filhos"
                  className="font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
                >
                  como funciona a guarda dos filhos
                </Link>
                . Em muitos atendimentos, as duas discussões acabam se tocando.
              </p>
            </div>

            <h2 className="mt-14 font-serif text-[46px] leading-[0.98] tracking-[-0.04em] text-[var(--color-trust)]">
              O que avaliar antes de decidir
            </h2>

            <p className="mt-6 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              A escolha adequada depende de uma análise concreta do caso. Em vez
              de perguntar apenas qual caminho é mais rápido, costuma ser mais
              útil perguntar qual caminho oferece mais segurança para esta
              família, neste momento, com este patrimônio.
            </p>

            <ul className="mt-7 space-y-4 text-[18px] leading-[1.8] text-[rgba(36,68,62,0.76)]">
              <li>Há acordo real entre os herdeiros ou apenas uma trégua momentânea?</li>
              <li>Os bens estão regularizados e corretamente documentados?</li>
              <li>Existe risco de discussão sobre meação, doações ou dívidas?</li>
              <li>O caso exige urgência, proteção patrimonial ou medida preventiva?</li>
            </ul>

            <p className="mt-7 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              Em atendimento estratégico, essa etapa evita uma falsa economia de
              tempo. Um procedimento aparentemente simples pode se tornar mais
              caro e mais lento se começar pela via errada. Já uma análise
              cuidadosa desde o início costuma reduzir retrabalho, desgaste
              familiar e risco de impugnações futuras.
            </p>

            <p className="mt-7 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              Para quem deseja aprofundar a lógica preventiva, há outro ponto
              relevante: inventário não é só reação ao falecimento. Em muitos
              contextos, ele revela a falta de uma estratégia anterior. Por isso
              faz sentido conectar esta leitura ao tema de{" "}
              <Link
                href="/artigos/testamento-e-organizacao-da-sucessao"
                className="font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
              >
                testamento e organização da sucessão
              </Link>
              .
            </p>

            <p className="mt-10 border-t border-[rgba(36,68,62,0.08)] pt-8 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              Se você chegou até aqui querendo um critério simples, ele é este:
              a melhor via é a que protege direitos, preserva previsibilidade e
              reduz atrito desnecessário. Em casos familiares, rapidez sem
              estratégia raramente é a solução mais segura.
            </p>

            <p className="mt-8 text-[18px] leading-[1.85] text-[rgba(36,68,62,0.76)]">
              Continue a leitura:
            </p>

            <p className="mt-4 text-[18px] leading-[1.85]">
              <Link
                href="/artigos/planejamento-sucessorio-para-familias"
                className="font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
              >
                Planejamento sucessório para famílias que desejam mais previsibilidade
              </Link>
            </p>

            <p className="mt-3 text-[18px] leading-[1.85]">
              <Link
                href="/artigos/pensao-alimenticia-como-e-definida"
                className="font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
              >
                Pensão alimentícia: como é definida e o que pode ser revisto
              </Link>
            </p>

            <p className="mt-3 text-[18px] leading-[1.85]">
              <Link
                href="/artigos"
                className="font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
              >
                Voltar para a listagem completa de artigos
              </Link>
            </p>
          </div>
        </article>

        <aside className="space-y-6">
          <div className="border border-[rgba(36,68,62,0.08)] bg-[#fbfaf7] p-6 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
              Neste artigo
            </p>
            <ul className="mt-5 space-y-4 text-[16px] leading-[1.5] text-[var(--color-trust)]">
              <li>Quando o extrajudicial faz sentido</li>
              <li>Quando o judicial se impõe</li>
              <li>Critérios práticos para decidir</li>
              <li>Links relacionados para leitura contínua</li>
            </ul>
          </div>

          <div className="border border-[rgba(36,68,62,0.08)] bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
            <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--color-humanity)]">
              Artigos relacionados
            </p>
            <div className="mt-5 space-y-5">
              {relatedArticles.slice(0, 3).map((relatedArticle) => (
                <div
                  key={relatedArticle.slug}
                  className="border-t border-[rgba(36,68,62,0.08)] pt-5 first:border-t-0 first:pt-0"
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-humanity)]">
                    {relatedArticle.category}
                  </p>
                  <Link
                    href={`/artigos/${relatedArticle.slug}`}
                    className="mt-2 block font-serif text-[27px] leading-[1.02] tracking-[-0.03em] text-[var(--color-trust)] transition-opacity duration-200 hover:opacity-80"
                  >
                    {relatedArticle.title}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

function MetaItem({
  label,
  value,
}: Readonly<{
  label: string;
  value: string;
}>) {
  return (
    <div>
      <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#d8b68a]">
        {label}
      </p>
      <p className="mt-2 text-[16px] leading-[1.55] text-[#f7f4ef]">{value}</p>
    </div>
  );
}
