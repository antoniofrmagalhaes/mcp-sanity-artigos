import type { Metadata } from "next";
import type { ReactNode } from "react";
import TestArticleNavSlider from "@/components/test-article-nav-slider";

type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "citation"; text: string }
  | { type: "sectionTitle"; id: string; number: string; title: string };

type ReferenceMatch = {
  match: string;
  url: string;
};

type ReferenceItem = {
  text: string;
  matches?: ReferenceMatch[];
};

type SummaryItem = {
  label: string;
  href?: string;
};

const articleBlocks: ArticleBlock[] = [
  {
    type: "sectionTitle",
    id: "sec-1",
    number: "1",
    title: "O DIREITO AO NOME",
  },
  {
    type: "paragraph",
    text:
      "Uma das preocupações primárias de todas as famílias quando se espera uma nova criança é como este novo ser irá se chamar. O nome, sem sombra de dúvidas, é um importante marco identitário de um indivíduo na sociedade, desempenhando função crucial na constituição da identidade individual, comunitária e cultural, operando como um dos primeiros e mais duradouros marcadores de reconhecimento do sujeito no mundo social. Para além de sua função de distinção, o nome atua como mediador entre o indivíduo e as estruturas sociais as quais o sujeito está inserido, possibilitando a sua inscrição em redes de pertencimento familiar, comunitária e histórica. Nesse sentido, a nomeação não se limita a um ato formal ou administrativo, mas integra uma rede de processos simbólicos de constituição do ser, por meio dos quais os sujeitos passam a ser reconhecidos, interpelados e situados no mundo.",
  },
  {
    type: "paragraph",
    text:
      "A centralidade do nome na formação da identidade revela-se especialmente evidente em contextos marcados por assimetrias históricas de poder, nos quais os mecanismos de nomeação participam da produção social das diferenças. O nome pode operar como elemento de exercício de autonomia, continuidade cultural e de afirmação identitária, assim como pode ser atravessado por processos de classificação, controle e normalização. Pontua-se que, “uma das formas de exercer autonomia é possuir um discurso sobre si mesmo. Discurso que se faz muito mais significativo quanto mais fundamentado no conhecimento concreto da realidade”. Ao refletir relações sociais mais amplas, a prática de nomear articula dimensões individuais e coletivas da identidade, evidenciando que o reconhecimento do sujeito não se dá de forma neutra, mas é construído no interior de estruturas que ultrapassam a dinâmica familiar nuclear.",
  },
  {
    type: "paragraph",
    text:
      "No ordenamento jurídico brasileiro, o nome recebe especial proteção na Constituição de 1988 por meio dos princípios da dignidade da pessoa humana e da autodeterminação dos povos, resguardando que cada cidadão possui seu espaço na sociedade pela sua forma de identificar. O Código Civil de 2002, ao estabelecer os “direitos da personalidade”, estrutura no artigo 16 que “toda pessoa tem direito ao nome, nele compreendidos o prenome e o sobrenome”, definindo especificamente o direito de os indivíduos se identificarem a partir da estrutura completa de reconhecimento estabelecida na sociedade brasileira. Já a Lei de Registros Públicos (Lei n. 6.015/1973) estrutura de forma específica e detalhada o registro civil de nascimento como ato constitutivo da personalidade jurídica, estabelecendo aos pais ou responsáveis a escolha do nome do recém-nascido. É nessa normativa que se estabelecem também os limites relacionados à proteção do titular do nome ao qual os pais escolheram em face de arbitrariedades que possam expor, futuramente, a criança “ao ridículo”, conforme estabelece o artigo 55, o qual se transcreve:",
  },
  {
    type: "citation",
    text:
      "Art. 55. Toda pessoa tem direito ao nome, nele compreendidos o prenome e o sobrenome, observado que ao prenome serão acrescidos os sobrenomes dos genitores ou de seus ascendentes, em qualquer ordem e, na hipótese de acréscimo de sobrenome de ascendente que não conste das certidões apresentadas, deverão ser apresentadas as certidões necessárias para comprovar a linha ascendente. (Redação dada pela Lei n. 14.382, de 2022)",
  },
  {
    type: "citation",
    text:
      "§ 1º O oficial de registro civil não registrará prenomes suscetíveis de expor ao ridículo os seus portadores, observado que, quando os genitores não se conformarem com a recusa do oficial, este submeterá por escrito o caso à decisão do juiz competente, independentemente da cobrança de quaisquer emolumentos. (Incluído pela Lei n. 14.382, de 2022).",
  },
  {
    type: "paragraph",
    text:
      "Da análise superficial da referida lei, é possível averiguar que a negativa ao registro do nome da criança se dará a partir da subjetividade do registrador, que tem a prerrogativa legal de não fazê-lo quando entender que os genitores escolheram “prenomes suscetíveis de expor ao ridículo os seus portadores”, instaurando-se assim, caso seja de vontade dos pais, um procedimento administrativo após a recusa do oficial de registro civil, qual seja a submissão “por escrito o caso à decisão do juiz competente”. A subjetividade, portanto, está alocada tão somente ao que diz respeito à possibilidade de exposição da criança ao ridículo, imaginando-se evitar que este indivíduo sofra, a partir de sua identificação, qualquer tipo de constrangimento.",
  },
  {
    type: "paragraph",
    text:
      "O problema da subjetividade nos dizeres legislativos certamente não será superado com a escrita desse texto, tão pouco é o objetivo que se procura, o que se propõe a reflexão nesse trabalho é, primordialmente, o fato de que, na sociedade moderna, o ato de conceder o nome vem-se tornando um resgate à ancestralidade e afirmação da identidade étnica-cultural daqueles povos que se apresentam como historicamente subalternizados, de maneira que, a estrutura estratificada da sociedade brasileira importe no momento em que o poder de exercício da subjetividade de uma autoridade, concebida pelo Estado, perpetua um movimento colonial de silenciamento e controle das subjetividades identitárias dos povos afrodescendentes/afro-brasileiros.",
  },
  {
    type: "sectionTitle",
    id: "sec-2",
    number: "2",
    title: "ESTUDOS DE CASOS EM MINAS GERAIS – PIIÊ E TUMI",
  },
  {
    type: "paragraph",
    text:
      "Nos últimos anos, a cidade de Belo Horizonte foi palco de grande repercussão midiática quando duas famílias tentaram, em um curto espaço de tempo, registrar seus recém-nascidos com nome ou sobrenomes de origens africanas, recebendo a negativa dos cartórios de Registro Civil e das Pessoas Naturais e, posteriormente, do Poder Judiciário. O conflito que vem sendo apresentado na sociedade mineira revela-se, com base em um olhar atento, mais profundo do que o simples debate entre autonomia familiar x critérios de admissibilidade jurídica.",
  },
  {
    type: "paragraph",
    text:
      "O primeiro caso, ocorrido em agosto de 2024, envolveu a família que escolheu por registrar o filho em homenagem ao primeiro faraó negro do Egito, Piiê, sendo o nome adaptado para a língua portuguesa como “Piíê”. De acordo com o portal digital de educação Brasil Escola, o faraó “governou o reino da Núbia (região da África que fica situada no atual território do Sudão) e se intitulou como verdadeiro Senhor do Egito, ou seja, o herdeiro das tradições espirituais dos faraós”. Os pais da criança, Danilo Prímola e Catarina Massena, receberam a primeira negativa de registro pelo Cartório do 2º Ofício de Registro Civil das Pessoas Naturais de Belo Horizonte, que argumentou que a grafia com dois “is” não poderia ser registrada, informando aos pais a necessidade de solicitar a aprovação ao Poder Judiciário e justificando a escolha do nome. Seguindo o trâmite administrativo previsto em lei, os genitores fizeram a solicitação ao juízo da Vara de Registros Públicos de Belo Horizonte, recebendo a negativa pela magistrada responsável com a seguinte justificativa:",
  },
  {
    type: "citation",
    text:
      "Apesar da origem do nome demonstrada pelos genitores, tenho que a grafia e a pronúncia, em especial pela grande proximidade com um conhecido passo de ballet (piê), certamente, na atualidade, será apto a expor a criança a ridículo, em especial na fase escolar, seja na infância e adolescência, em que a prática do bullying é cruel, não podendo ser desconsiderado, ainda, a grande dificuldade que o menor enfrentaria no dia a dia, pela dificuldade da compreensão acerca de seu nome. Assim, INDEFIRO O REGISTRO NA FORMA PRETENDIDA, facultando aos pais, caso insistam no mesmo nome, a sua utilização como segundo prenome, de modo a possibilitar que o filho se identifique com aquele que melhor se ajustar.",
  },
  {
    type: "paragraph",
    text:
      "Com a negativa, o casal apresentou recurso e, em segunda instância, o Tribunal de Justiça do Estado de Minas Gerais manteve a negativa, com fundamento na Lei n. 6.015/1973. Após ambas negativas, o casal vinculou a situação a canais de ampla repercussão midiática e, com o apoio da Defensoria Pública do Estado de Minas Gerais, por meio de um pedido de reconsideração em primeira instância, demonstrando novamente o contexto cultural e histórico da escolha do nome, conseguiram registrar o filho com o nome Piiê. Segundo informações divulgadas pela Defensoria, a magistrada “mesmo convicta que o menino estará sujeito, pela dificuldade da grafia e pela pronúncia, a constrangimentos (...) autorizou o registro na forma pretendida”.",
  },
  {
    type: "paragraph",
    text:
      "Em setembro de 2025, outro casal escolheu para a filha o nome Tumi Mboup, como um movimento de “reafricanização”. Segundo entrevista concedida pelos pais, o nome tem origem senegalesa e busca “reconectar a criança à sua ancestralidade (...) funcionando como um gesto de resistência cultural e histórica contra o legado da colonização que sistematicamente apagou as origens e tradições africanas”. Os pais da recém-nascida, mãe historiadora e pai sociólogo, tentaram registrar a filha no Cartório de Venda Nova, que fica dentro do hospital que a criança nasceu, recebendo a primeira recusa sob a justificativa de que “Mboup seria um sobrenome e, portanto, não poderia compor o prenome da criança”. Ao sair do hospital, tentaram o registro no Cartório de Registro Civil do 3º Subdistrito de Belo Horizonte, que também recusou o registro, sendo protocolado em sequência o pedido judicial.",
  },
  {
    type: "paragraph",
    text:
      "Desde o início, os pais defenderam a escolha do nome pela significância ancestral que ele carrega. Em entrevista à Revista Afirmativa o pai assim se posicionou:",
  },
  {
    type: "citation",
    text:
      "Queremos que, ao olhar para nós, Tumi Mboup saiba que nossa origem é a África. E não se trata de uma questão apenas afetiva. O nome é político, tanto para mim quanto para Kelly, que é historiadora e estuda questões raciais. Não podemos, nesta altura, aceitar o processo colonizador.",
  },
  {
    type: "paragraph",
    text:
      "Após ambas negativas cartorárias, a família também recebeu a negativa da Vara de Registros Públicos em primeira instância que, segundo informado pelo Instituto Brasileiro de Direito das Famílias e Sucessões (IBDFAM), permitiu o primeiro nome “Tumi”, mas negou o segundo, sob o argumento de que",
  },
  {
    type: "citation",
    text:
      "[...] o nome composto não deixa claro se se trata de um prenome ou de sobrenome, o que gera confusão, considerando a estrutura tradicional de nomes adotada em nosso ordenamento jurídico, apresentando, ainda, uma ambiguidade que não pode ser simplesmente ignorada.",
  },
  {
    type: "paragraph",
    text:
      "Ao apresentar o recurso competente, os pais afirmaram na entrevista concedida que o TJMG fundamentou que “além da questão do sobrenome, que a pronúncia do nome seria ‘difícil’”. Estrategicamente, e como o pai reside no Rio de Janeiro, tentaram registrar a filha na capital e lá obtiveram sucesso.",
  },
  {
    type: "paragraph",
    text:
      "A ilustração dos episódios acima, em primeiro plano, se vistos isolados, podem não parecer ter relação ou, ainda, parecer não significar uma falha sistemática na adoção de nomes não europeus, todavia, quando observados em conjunto, alcançam fortes indicativos de um sistema de apagamento identitário que opera no Brasil há longas décadas. Não apenas os casos de Tumi e Piiê, mas na história recente, Iyami Ayodele, em 2007; Makeda Foluke, em 2016; e Zion Nzobale, também em 2025 foram crianças que enfrentaram, logo ao nascer, longa burocracia e diversas negativas do Estado (nas instâncias administrativas e judiciais), para poderem existir na sociedade afirmando a sua relação com ancestralidade negra.",
  },
  {
    type: "paragraph",
    text:
      "O que se observa é que há de maneira eminente a atuação de uma engrenagem administrativa e jurídica que opera segundo parâmetros previamente estabelecidos vinculados a uma tradição eurocentrada, que tem forte dificuldade em reconhecer nomes de origem africana, mesmo o Brasil sendo um país composto por uma população majoritariamente negra",
  },
];

const consolidatedNotes = [
  "1. Este trabalho foi realizado com apoio da Coordenação de Aperfeiçoamento de Pessoal de Nível Superior – Brasil (CAPES) – Código de Financiamento 001.",
];

const consolidatedReferences: ReferenceItem[] = [
  {
    text:
      "2. SOUZA, Neusa Santos. Torna-se negro: as vicissitudes da identidade do negro brasileiro em ascensão social. Rio de Janeiro: Edições Graal, 1983. Disponível em: https://files.cercomp.ufg.br/weby/up/1154/o/Neusa_Santos_Souza_-_Tornar-se_Negro.pdf?1599239573. Acesso em: 2 jan. 2026.",
    matches: [
      {
        match:
          "https://files.cercomp.ufg.br/weby/up/1154/o/Neusa_Santos_Souza_-_Tornar-se_Negro.pdf?1599239573",
        url: "https://files.cercomp.ufg.br/weby/up/1154/o/Neusa_Santos_Souza_-_Tornar-se_Negro.pdf?1599239573",
      },
    ],
  },
  {
    text:
      "3. BRASIL. Lei n. 10.406, de 10 de janeiro de 2002. Institui o Código Civil. Brasília, DF: Presidência da República. Disponível em: https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm. Acesso em: 4 jan. 2026.",
    matches: [
      {
        match: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm",
        url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm",
      },
    ],
  },
  {
    text:
      "4. BRASIL. Lei n. 6.015, de 31 de dezembro de 1973. Dispõe sobre os registros públicos, e dá outras providências. Brasília, DF: Presidente da República, [2025]. Disponível em: https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm. Acesso em: 4 jan. 2026.",
    matches: [
      {
        match: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm",
        url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm",
      },
    ],
  },
  {
    text:
      "5. CARVALHO, Leandro. “Faraós negros do Egito Antigo”. Brasil Escola, [s.d.].",
  },
  {
    text:
      "6. BELO HORIZONTE. Vara de Registros Públicos da Comarca de Belo Horizonte – Justiça de Primeira Instância. Processo nº 52179/30-03.2024.8.13.0024.",
  },
  {
    text:
      "7. SILVA, Cristiane. Após Defensoria Pública reverter decisão judicial, pais registram o filho Piíê em homenagem ao primeiro faraó negro. Defensoria Pública do Estado de Minas Gerais.",
  },
  {
    text:
      "8. CAROLAINE, Késsia. Pais enfrentam dificuldades para registrar filha com nome de origem africana. Revista Afirmativa – História e Memória.",
  },
  {
    text:
      "9. CAROLAINE, Késsia. Pais enfrentam dificuldades para registrar filha com nome de origem africana. Revista Afirmativa – História e Memória.",
  },
  {
    text:
      "10. VICENTE, Fábio Rodrigo. Pais enfrentam dificuldades para registrar filha com nome de origem africana. [Entrevista concedida à Késsia Carolaine]. Revista Afirmativa – História e Memória.",
  },
  {
    text:
      "11. INSTITUTO Brasileiro de Direito das Famílias e Sucessões – IBDFAM. Justiça mineira autoriza registro de prenome de origem africana, mas proíbe nome composto.",
  },
  {
    text:
      "12. CAROLAINE, Késsia. Pais registram filha com nome de origem africana no Rio de Janeiro, após impasses em Minas Gerais. Revista Afirmativa – História e Memória.",
  },
  {
    text:
      "13. ASSOCIAÇÃO dos Jornais Registradores do Brasil – ANOREG/BR. Cartório impede registro de nome africano para criança. Brasília.",
  },
  {
    text:
      "14. NITAHARA, Akemi. Família recorre à justiça para registrar filha com nome africano. Agência Brasil.",
  },
];

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderTextWithMatches(text: string, matches?: ReferenceMatch[]) {
  if (!Array.isArray(matches) || matches.length === 0) {
    return text;
  }

  const validMatches = matches.filter((item) => item.match && item.url);
  if (validMatches.length === 0) {
    return text;
  }

  const sortedMatches = [...validMatches].sort((a, b) => b.match.length - a.match.length);
  const matchByText = new Map(sortedMatches.map((item) => [item.match, item.url]));
  const pattern = sortedMatches.map((item) => escapeRegex(item.match)).join("|");
  const regex = new RegExp(pattern, "g");
  const nodes: ReactNode[] = [];

  let cursor = 0;
  let occurrence = 0;
  let found = regex.exec(text);

  while (found) {
    const matchedText = found[0];
    const start = found.index;
    const end = start + matchedText.length;

    if (start > cursor) {
      nodes.push(text.slice(cursor, start));
    }

    const href = matchByText.get(matchedText);
    if (href) {
      nodes.push(
        <a
          key={`match-${occurrence}-${start}`}
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          className="font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
        >
          {matchedText}
        </a>,
      );
    } else {
      nodes.push(matchedText);
    }

    cursor = end;
    occurrence += 1;
    found = regex.exec(text);
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }

  return nodes;
}

const summaryItems: SummaryItem[] = [
  { label: "1. O direito ao nome.", href: "#sec-1" },
  { label: "2. Estudos de casos em Minas Gerais – Piiê e Tumi.", href: "#sec-2" },
  { label: "3. A estrutura da identidade familiar no Brasil colonial." },
  { label: "4. Colonialidade do ser e a identificação do negro na sociedade moderna." },
  { label: "5. Considerações finais." },
  { label: "6. Referências.", href: "#sec-referencias" },
];

const sideNavItems = summaryItems
  .filter((item): item is Required<Pick<SummaryItem, "href" | "label">> => Boolean(item.href))
  .map((item) => ({ href: item.href, label: item.label }));

export const metadata: Metadata = {
  title: "Teste | Artigo Acadêmico",
  description: "Página de teste para layout de artigo acadêmico em fluxo contínuo.",
};

export default function TestArticlePage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] py-12 lg:py-16">
      <TestArticleNavSlider items={sideNavItems} />
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <article className="mx-auto w-full max-w-[860px] border border-[rgba(36,68,62,0.12)] bg-[#f2f0ed] px-8 py-12 shadow-[0_14px_30px_rgba(15,23,42,0.08)] lg:px-14 lg:py-16">
          <div className="mx-auto h-px w-full max-w-[720px] bg-[rgba(36,68,62,0.62)]" />

          <header className="flex min-h-[72vh] flex-col justify-between pt-12 text-right lg:min-h-[78vh] lg:pt-14">
            <h1 className="mx-auto max-w-[650px] pt-24 text-center font-sans text-[22px] font-medium uppercase leading-[1.35] tracking-[0.01em] text-[var(--color-trust)] lg:pt-28">
              ENTRE O REGISTRO E O RECONHECIMENTO: COLONIALIDADE DO SER E O DIREITO AO NOME NA
              SOCIEDADE BRASILEIRA
            </h1>

            <div className="ml-auto mt-14 max-w-[720px] space-y-12 text-[var(--color-trust)]">
              <div>
                <p className="font-serif text-[22px] font-semibold leading-[1.15]">
                  Isadora de Oliveira Costa e Silva
                </p>
                <p className="ml-auto mt-4 max-w-[680px] font-serif text-[16px] leading-[1.45] text-[rgba(36,68,62,0.92)]">
                  Mestranda em Direito pelo Programa de Pós-Graduação da Pontifícia Universidade
                  Católica de Minas Gerais na linha Teorias do Direito e da Justiça. Advogada.
                </p>
              </div>

              <div>
                <p className="font-serif text-[22px] font-semibold leading-[1.15]">
                  Nathália de Campos Valadares
                </p>
                <p className="ml-auto mt-4 max-w-[680px] font-serif text-[16px] leading-[1.45] text-[rgba(36,68,62,0.92)]">
                  Mestra <em>cum laude</em> em Direito Privado. Pós-Graduada em Direito Civil.
                  Autora do livro <em>Famílias Coparentais</em>. Professora. Advogada Especialista
                  em Direito de Família, Sucessões e Infância e Juventude.
                </p>
              </div>
            </div>

            <section className="mx-auto mt-14 w-full max-w-[720px] text-center">
              <h2 className="font-serif text-[22px] uppercase leading-[1.1] tracking-[0.03em] text-[var(--color-trust)]">
                Sumário
              </h2>
              <div className="mx-auto mt-3 h-px w-full bg-[rgba(36,68,62,0.62)]" />
              <p className="mx-auto mt-5 max-w-[690px] text-left font-serif text-[16px] leading-[1.35] text-[rgba(36,68,62,0.95)]">
                {summaryItems.map((item) =>
                  item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className="mr-1 font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span key={item.label} className="mr-1">
                      {item.label}
                    </span>
                  ),
                )}
              </p>
              <div className="mx-auto mt-4 h-px w-full bg-[rgba(36,68,62,0.62)]" />
            </section>
          </header>

          <div className="mt-14 space-y-9">
            {articleBlocks.map((block, index) => {
              if (block.type === "sectionTitle") {
                return (
                  <h2
                    key={`${block.id}-${block.number}-${block.title}`}
                    id={block.id}
                    className="font-serif text-[22px] uppercase leading-[1.2] tracking-[0.01em] text-[var(--color-trust)]"
                  >
                    <span className="mr-3">{block.number}</span>
                    {block.title}
                  </h2>
                );
              }

              if (block.type === "citation") {
                return (
                  <blockquote
                    key={`citation-${index}`}
                    className="ml-[250px] border-l border-[rgba(36,68,62,0.38)] pl-4 font-serif text-[0.875rem] leading-[1.45] text-[rgba(36,68,62,0.92)]"
                  >
                    {block.text}
                  </blockquote>
                );
              }

              return (
                <p
                  key={`paragraph-${index}`}
                  className="font-serif text-[16px] leading-[1.45] text-[rgba(36,68,62,0.95)]"
                >
                  {block.text}
                </p>
              );
            })}
          </div>

          <section id="sec-referencias" className="mt-14 border-t border-[rgba(36,68,62,0.25)] pt-8">
            <h3 className="font-serif text-[22px] uppercase leading-[1.2] tracking-[0.02em] text-[var(--color-trust)]">
              Notas e Referências Consolidadas
            </h3>
            <div className="mt-5 space-y-5">
              {consolidatedNotes.map((item) => (
                <p
                  key={item}
                  className="font-serif text-[16px] leading-[1.4] text-[rgba(36,68,62,0.88)]"
                >
                  {item}
                </p>
              ))}
              {consolidatedReferences.map((item) => (
                <p
                  key={item.text}
                  className="font-serif text-[16px] leading-[1.4] text-[rgba(36,68,62,0.88)]"
                >
                  {renderTextWithMatches(item.text, item.matches)}
                </p>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
