import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const blog = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      // Transform string to Date object
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: image().optional(),
      cover: z.string().optional(),
      collection: z.string().optional(),
      collectionDescription: z.string().optional(),
      tags: z.array(z.string()).optional(),
      enableComments: z.boolean().optional(),
    }),
});

// 周刊：每期一个 md，期号 + 日期 + 一组条目（标题、链接、一句话说明）。
// 与「文章」并列，是站点的第二条内容线。
const weekly = defineCollection({
  loader: glob({ base: "./src/content/weekly", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    issue: z.number().int().positive(),
    pubDate: z.coerce.date(),
    description: z.string().optional(),
    cover: z.string().optional(),
    // 期首引言：渲染在封面下方、「本期条目」之前，空行分段，支持 **加粗**。
    intro: z.string().optional(),
    tags: z.array(z.string()).optional(),
    items: z
      .array(
        z.object({
          date: z.coerce.date().optional(),
          title: z.string(),
          url: z.string(),
          note: z.string().optional(),
          tag: z.string().optional(),
        }),
      )
      .default([]),
    enableComments: z.boolean().optional(),
  }),
});

const about = defineCollection({
  loader: glob({ base: "./src/content/about", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = { blog, weekly, about };
