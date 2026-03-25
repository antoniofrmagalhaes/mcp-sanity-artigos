export type ArticleCategory =
  | "Inventário"
  | "Guarda e convivência"
  | "Planejamento sucessório"
  | "Divórcio"
  | "Alimentos"
  | "Sucessões";

export type ArticleAuthor = {
  name: string;
  role: string;
};

export type ArticleListItem = {
  slug: string;
  category: ArticleCategory;
  title: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  featured?: boolean;
};

export type ArticleDetail = ArticleListItem & {
  author: ArticleAuthor;
  coverImage: string;
};

export const articleList: ArticleListItem[] = [
  {
    slug: "inventario-judicial-ou-extrajudicial",
    category: "Inventário",
    title: "Inventário judicial ou extrajudicial: quando cada caminho é indicado",
    excerpt:
      "Entenda os fatores que influenciam a escolha do procedimento e como reduzir desgaste na regularização da sucessão.",
    readTime: "8 min de leitura",
    publishedAt: "24 mar 2026",
    featured: true,
  },
  {
    slug: "como-funciona-a-guarda-dos-filhos",
    category: "Guarda e convivência",
    title: "Como funciona a guarda dos filhos e o que o Judiciário observa",
    excerpt:
      "Aspectos práticos sobre guarda, convivência e os critérios usados para proteger o melhor interesse da criança.",
    readTime: "7 min de leitura",
    publishedAt: "19 mar 2026",
  },
  {
    slug: "planejamento-sucessorio-para-familias",
    category: "Planejamento sucessório",
    title: "Planejamento sucessório para famílias que desejam mais previsibilidade",
    excerpt:
      "Estratégias jurídicas que ajudam a organizar patrimônio, reduzir conflitos e dar segurança às próximas gerações.",
    readTime: "9 min de leitura",
    publishedAt: "13 mar 2026",
  },
  {
    slug: "partilha-de-bens-no-divorcio",
    category: "Divórcio",
    title: "Partilha de bens no divórcio: o que precisa ser analisado",
    excerpt:
      "Regime de bens, patrimônio comum e particular e os principais pontos que influenciam a divisão patrimonial.",
    readTime: "6 min de leitura",
    publishedAt: "7 mar 2026",
  },
  {
    slug: "pensao-alimenticia-como-e-definida",
    category: "Alimentos",
    title: "Pensão alimentícia: como é definida e o que pode ser revisto",
    excerpt:
      "Entenda os critérios para fixação, revisão e execução de alimentos em diferentes contextos familiares.",
    readTime: "7 min de leitura",
    publishedAt: "28 fev 2026",
  },
  {
    slug: "testamento-e-organizacao-da-sucessao",
    category: "Sucessões",
    title: "Testamento e organização da sucessão: quando vale a pena planejar",
    excerpt:
      "Planejar com antecedência pode evitar disputas, preservar vontade e facilitar a transição patrimonial.",
    readTime: "8 min de leitura",
    publishedAt: "20 fev 2026",
  },
];

export const articleDetails: ArticleDetail[] = articleList.map((item) => ({
  ...item,
  author: {
    name: "Nathália Valadares",
    role: "Advogada em Família e Sucessões",
  },
  coverImage: item.featured ? "/hero_bg.png" : "/image_3.png",
}));

export function getArticleBySlug(slug: string) {
  return articleDetails.find((article) => article.slug === slug);
}
