import { defineField, defineType } from "sanity";

export const mediaAppearanceType = defineType({
  name: "mediaAppearance",
  title: "Imprensa",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      validation: (rule) => rule.required().min(8),
    }),
    defineField({
      name: "category",
      title: "Categoria",
      type: "string",
      options: {
        list: [
          { title: "Notícia", value: "news" },
          { title: "Vídeo", value: "video" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "source",
      title: "Fonte / Canal",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Descrição",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().min(24),
    }),
    defineField({
      name: "href",
      title: "Link",
      type: "url",
      validation: (rule) =>
        rule.required().uri({
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "ctaLabel",
      title: "Texto do botão",
      type: "string",
      initialValue: "Acessar publicação",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "thumbnail",
      title: "Thumbnail",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Publicado em",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "source",
      media: "thumbnail",
      category: "category",
    },
    prepare({ title, subtitle, media, category }) {
      return {
        title,
        subtitle: `${category === "video" ? "Vídeo" : "Notícia"} • ${subtitle}`,
        media,
      };
    },
  },
});
