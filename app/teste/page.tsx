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
      "No ordenamento jurídico brasileiro, o nome recebe especial proteção na Constituição de 1988 por meio dos princípios da dignidade da pessoa humana e da autodeterminação dos povos, resguardando que cada cidadão possui seu espaço na sociedade pela sua forma de identificar. O Código Civil de 2002, ao estabelecer os “direitos da personalidade”, estrutura no artigo 16 que “toda pessoa tem direito ao nome, nele compreendidos o prenome e o sobrenome”, definindo especificamente o direito de os indivíduos se identificarem a partir da estrutura completa de reconhecimento estabelecida na sociedade brasileira. Já a Lei de Registros Públicos (Lei n. 6.015/1973) estrutura de forma específica e detalhada o registro civil de nascimento como ato constitutivo da personalidade jurídica, estabelecendo aos pais ou responsáveis a escolha do nome de recém-nascido. É nessa normativa que estabelece também os limites relacionados à proteção do titular do nome ao qual os pais escolheram em face de arbitrariedades que possam expor, futuramente, a criança “ao ridículo”, conforme estabelece o artigo 55, o qual se transcreve:",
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
      "O problema da subjetividade nos dizeres legislativos certamente não será superado com a escrita desse texto, tão pouco é o objetivo que se procura, o que se propõe a reflexão nesse trabalho é, primordialmente, o fato de que, na sociedade moderna, o ato de conceder o nome vem-se tornando um regate à ancestralidade e afirmação da identidade étnica-cultural daqueles povos que se apresentam como historicamente subalternizados, de maneira que, a estrutura estratificada da sociedade brasileira importe no momento em que o poder de exercício da subjetividade de uma autoridade, concebida pelo Estado, perpetua um movimento colonial de silenciamento e controle das subjetividades identitárias dos povos afrodescendentes/afro-brasileiros.",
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
      "Nos últimos anos, a cidade de Belo Horizonte foi palco de grande repercussão midiática quando duas famílias tentaram, em um curto espaço de tempo, registrar os nomes de seus filhos com marcas identitárias afro-brasileiras.",
  },
  {
    type: "sectionTitle",
    id: "sec-3",
    number: "3",
    title: "A ESTRUTURA DA IDENTIDADE FAMILIAR NO BRASIL COLONIAL",
  },
  {
    type: "paragraph",
    text: "Trecho de continuidade desta seção será integrado conforme as próximas páginas do documento original.",
  },
  {
    type: "sectionTitle",
    id: "sec-4",
    number: "4",
    title: "COLONIALIDADE DO SER E A IDENTIFICAÇÃO DO NEGRO NA SOCIEDADE MODERNA",
  },
  {
    type: "paragraph",
    text: "Trecho de continuidade desta seção será integrado conforme as próximas páginas do documento original.",
  },
  {
    type: "sectionTitle",
    id: "sec-5",
    number: "5",
    title: "CONSIDERAÇÕES FINAIS",
  },
  {
    type: "paragraph",
    text: "Trecho de continuidade desta seção será integrado conforme as próximas páginas do documento original.",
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

const summaryItems = [
  { label: "O direito ao nome.", href: "#sec-1" },
  { label: "Estudos de casos em Minas Gerais – Piiê e Tumi.", href: "#sec-2" },
  { label: "A estrutura da identidade familiar no Brasil colonial.", href: "#sec-3" },
  { label: "Colonialidade do ser e a identificação do negro na sociedade moderna.", href: "#sec-4" },
  { label: "Considerações finais.", href: "#sec-5" },
  { label: "Referências.", href: "#sec-referencias" },
];

export const metadata: Metadata = {
  title: "Teste | Artigo Acadêmico",
  description: "Página de teste para layout de artigo acadêmico em fluxo contínuo.",
};

export default function TestArticlePage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] py-12 lg:py-16">
      <TestArticleNavSlider items={summaryItems} />
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <article className="mx-auto w-full max-w-[860px] border border-[rgba(36,68,62,0.12)] bg-[#f2f0ed] px-8 py-12 shadow-[0_14px_30px_rgba(15,23,42,0.08)] lg:px-14 lg:py-16">
          <div className="mx-auto h-px w-full max-w-[720px] bg-[rgba(36,68,62,0.62)]" />

          <header className="flex min-h-[72vh] flex-col justify-between pt-12 text-right lg:min-h-[78vh] lg:pt-14">
            <h1 className="ml-auto max-w-[760px] pt-24 font-sans text-[22px] font-medium uppercase leading-[1.35] tracking-[0.01em] text-[var(--color-trust)] lg:pt-28">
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
              <ol className="mx-auto mt-5 max-w-[690px] list-none space-y-2 text-left font-serif text-[16px] leading-[1.35] text-[rgba(36,68,62,0.95)]">
                {summaryItems.map((item, index) => (
                  <li key={item.href} className="flex items-start gap-2">
                    <span className="inline-block min-w-[1.5rem]">{index + 1}.</span>
                    <a
                      href={item.href}
                      className="block min-w-0 font-medium text-[var(--color-elegance)] underline decoration-[rgba(160,128,93,0.45)] underline-offset-4 transition-opacity duration-200 hover:opacity-80"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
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
