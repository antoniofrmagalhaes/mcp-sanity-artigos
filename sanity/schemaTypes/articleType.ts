import { defineArrayMember, defineField, defineType } from "sanity";

export const articleType = defineType({
  name: "article",
  title: "Artigo",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titulo",
      type: "string",
      validation: (rule) => rule.required().min(12).max(140),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "cid",
      title: "CID",
      type: "string",
      description: "Identificador de conteúdo estável para publicação editorial.",
      validation: (rule) => rule.regex(/^cidv1-[a-f0-9]{16,64}$/).warning("Formato esperado: cidv1-<hash>."),
    }),
    defineField({
      name: "taxonomy",
      title: "Taxonomia",
      type: "articleTaxonomy",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publication",
      title: "Publicacao",
      type: "articlePublication",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "articleSeo",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hero",
      title: "Hero",
      type: "articleHero",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Autor",
      type: "articleAuthor",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "coAuthors",
      title: "Coautores",
      type: "array",
      of: [defineArrayMember({ type: "articleAuthor" })],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: "frontMatter",
      title: "Abertura",
      type: "articleFrontMatter",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "sections",
      title: "Secoes",
      type: "array",
      of: [defineArrayMember({ type: "articleSection" })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "footnotes",
      title: "Notas",
      type: "array",
      of: [defineArrayMember({ type: "articleFootnote" })],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "references",
      title: "Referencias",
      type: "array",
      validation: (rule) => rule.required().min(3),
      of: [defineArrayMember({ type: "articleReference" })],
    }),
  ],
  preview: {
    select: {
      title: "title",
      primaryAuthor: "author.name",
      displayMode: "hero.displayMode",
      media: "hero.coverImage",
    },
    prepare({ title, primaryAuthor, displayMode, media }) {
      const subtitleParts = [primaryAuthor, displayMode].filter(Boolean);

      return {
        title,
        subtitle: subtitleParts.join(" • "),
        media,
      };
    },
  },
});
