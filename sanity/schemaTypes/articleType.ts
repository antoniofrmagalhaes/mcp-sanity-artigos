import { defineArrayMember, defineField, defineType } from "sanity";

function createArticleCid() {
  const hexLength = 40;

  if (typeof globalThis.crypto !== "undefined" && "getRandomValues" in globalThis.crypto) {
    const bytes = globalThis.crypto.getRandomValues(new Uint8Array(hexLength / 2));
    const hash = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
    return `cidv1-${hash}`;
  }

  const fallback = `${Date.now().toString(16)}${Math.random().toString(16).slice(2)}`.slice(
    0,
    hexLength,
  );
  return `cidv1-${fallback.padEnd(hexLength, "0")}`;
}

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
      initialValue: () => createArticleCid(),
      validation: (rule) =>
        rule.regex(/^cidv1-[a-f0-9]{16,64}$/).warning("Formato esperado: cidv1-<hash>."),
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
