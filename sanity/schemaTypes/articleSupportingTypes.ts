import { defineArrayMember, defineField, defineType } from "sanity";

const richTextOf = [
  defineArrayMember({
    type: "block",
    styles: [
      { title: "Paragrafo", value: "normal" },
      { title: "Titulo 2", value: "h2" },
      { title: "Titulo 3", value: "h3" },
      { title: "Citacao", value: "blockquote" },
    ],
    marks: {
      decorators: [
        { title: "Negrito", value: "strong" },
        { title: "Italico", value: "em" },
      ],
      annotations: [
        {
          name: "link",
          title: "Link",
          type: "object",
          fields: [
            defineField({
              name: "href",
              title: "URL",
              type: "url",
              validation: (rule) =>
                rule.required().uri({ allowRelative: true, scheme: ["http", "https"] }),
            }),
          ],
        },
      ],
    },
  }),
];

export const articleAuthorType = defineType({
  name: "articleAuthor",
  title: "Autor do artigo",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Nome",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Funcao",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "credentials",
      title: "Credenciais",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "bio",
      title: "Mini bio",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().min(40).max(1200),
    }),
    defineField({
      name: "description",
      title: "Descricao editorial",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(1200),
    }),
    defineField({
      name: "location",
      title: "Localizacao",
      type: "string",
    }),
    defineField({
      name: "isPrimary",
      title: "Autoria principal",
      type: "boolean",
      initialValue: false,
    }),
  ],
});

export const articleReferenceMatchType = defineType({
  name: "articleReferenceMatch",
  title: "Match de referencia",
  type: "object",
  fields: [
    defineField({
      name: "pattern",
      title: "Padrao",
      type: "string",
      description: "Texto literal ou regex para localizar o trecho linkavel.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: (rule) =>
        rule.required().uri({ allowRelative: false, scheme: ["http", "https"] }),
    }),
    defineField({
      name: "isRegex",
      title: "Usar regex",
      type: "boolean",
      initialValue: false,
    }),
  ],
});

export const articleTaxonomyType = defineType({
  name: "articleTaxonomy",
  title: "Taxonomia",
  type: "object",
  fields: [
    defineField({
      name: "topics",
      title: "Temas",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.required().min(1).max(6),
    }),
  ],
});

export const articlePublicationType = defineType({
  name: "articlePublication",
  title: "Publicacao",
  type: "object",
  fields: [
    defineField({
      name: "publishedAt",
      title: "Publicado em",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "originalPublication",
      title: "Publicacao original",
      type: "string",
    }),
    defineField({
      name: "publicationLink",
      title: "Publicacao",
      type: "object",
      fields: [
        defineField({
          name: "title",
          title: "Titulo",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "href",
          title: "Link",
          type: "url",
          validation: (rule) =>
            rule.required().uri({ allowRelative: false, scheme: ["http", "https"] }),
        }),
      ],
    }),
    defineField({
      name: "edition",
      title: "Edicao",
      type: "string",
    }),
    defineField({
      name: "volume",
      title: "Volume",
      type: "string",
    }),
    defineField({
      name: "pages",
      title: "Paginas",
      type: "string",
    }),
  ],
});

export const articleSeoType = defineType({
  name: "articleSeo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({
      name: "excerpt",
      title: "Resumo",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().min(60).max(260),
    }),
    defineField({
      name: "featured",
      title: "Destaque",
      type: "boolean",
      initialValue: false,
    }),
  ],
});

export const articleHeroType = defineType({
  name: "articleHero",
  title: "Hero",
  type: "object",
  fields: [
    defineField({
      name: "coverImage",
      title: "Imagem de capa",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "coverImageAlt",
      title: "Texto alternativo da capa",
      type: "string",
      validation: (rule) =>
        rule.custom((value, context) => {
          const hasImage = Boolean((context.parent as { coverImage?: unknown } | undefined)?.coverImage);
          if (hasImage && !value) {
            return "Informe o texto alternativo quando houver imagem de capa.";
          }
          return true;
        }),
    }),
    defineField({
      name: "displayMode",
      title: "Modo de exibicao",
      type: "string",
      initialValue: "editorial-header",
      options: {
        list: [
          { title: "Capa", value: "cover" },
          { title: "Cabecalho editorial", value: "editorial-header" },
          { title: "Minimal", value: "minimal" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
  ],
});

export const articleFrontMatterType = defineType({
  name: "articleFrontMatter",
  title: "Abertura",
  type: "object",
  fields: [
    defineField({
      name: "kicker",
      title: "Kicker",
      type: "string",
    }),
    defineField({
      name: "subtitle",
      title: "Subtitulo",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "abstract",
      title: "Resumo academico",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().min(80),
    }),
    defineField({
      name: "titleNote",
      title: "Nota de titulo",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required().min(24),
    }),
    defineField({
      name: "summaryItems",
      title: "Itens de sumario",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.required().min(2).max(6),
    }),
    defineField({
      name: "lead",
      title: "Lead",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().min(80),
    }),
  ],
});

export const articleRichTextBlockType = defineType({
  name: "articleRichTextBlock",
  title: "Bloco de texto",
  type: "object",
  fields: [
    defineField({
      name: "content",
      title: "Conteudo",
      type: "array",
      of: richTextOf,
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    prepare() {
      return { title: "Texto corrido" };
    },
  },
});

export const articlePullQuoteBlockType = defineType({
  name: "articlePullQuoteBlock",
  title: "Pull quote",
  type: "object",
  fields: [
    defineField({
      name: "quote",
      title: "Citacao",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().min(20),
    }),
    defineField({
      name: "attribution",
      title: "Atribuicao",
      type: "string",
    }),
  ],
});

export const articleLegalExcerptBlockType = defineType({
  name: "articleLegalExcerptBlock",
  title: "Trecho legal",
  type: "object",
  fields: [
    defineField({
      name: "source",
      title: "Fonte",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "citation",
      title: "Citacao",
      type: "string",
    }),
    defineField({
      name: "excerpt",
      title: "Trecho",
      type: "text",
      rows: 5,
      validation: (rule) => rule.required().min(20),
    }),
  ],
});

export const articleCalloutBlockType = defineType({
  name: "articleCalloutBlock",
  title: "Callout",
  type: "object",
  fields: [
    defineField({
      name: "tone",
      title: "Tom",
      type: "string",
      initialValue: "note",
      options: {
        list: [
          { title: "Nota", value: "note" },
          { title: "Atencao", value: "warning" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      title: "Titulo",
      type: "string",
    }),
    defineField({
      name: "body",
      title: "Conteudo",
      type: "array",
      of: richTextOf,
      validation: (rule) => rule.required().min(1),
    }),
  ],
});

export const articleSectionType = defineType({
  name: "articleSection",
  title: "Secao editorial",
  type: "object",
  fields: [
    defineField({
      name: "id",
      title: "ID",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "number",
      title: "Numero",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      title: "Titulo",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "content",
      title: "Conteudo",
      type: "array",
      of: [
        defineArrayMember({ type: "articleRichTextBlock" }),
        defineArrayMember({ type: "articlePullQuoteBlock" }),
        defineArrayMember({ type: "articleLegalExcerptBlock" }),
        defineArrayMember({ type: "articleCalloutBlock" }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "number",
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle: subtitle ? `Secao ${subtitle}` : "Secao editorial",
      };
    },
  },
});

export const articleFootnoteType = defineType({
  name: "articleFootnote",
  title: "Nota",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Identificador",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "content",
      title: "Conteudo",
      type: "array",
      of: richTextOf,
      validation: (rule) => rule.required().min(1),
    }),
  ],
});

export const articleReferenceType = defineType({
  name: "articleReference",
  title: "Referencia",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Rotulo",
      type: "string",
    }),
    defineField({
      name: "text",
      title: "Texto",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().min(20),
    }),
    defineField({
      name: "matches",
      title: "Matches",
      type: "array",
      of: [defineArrayMember({ type: "articleReferenceMatch" })],
      validation: (rule) => rule.max(8),
    }),
  ],
});
