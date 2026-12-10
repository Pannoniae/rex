import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				// false: keep this page's headings as written instead of title-casing them
				// (src/plugins/title-case-headings.mjs), e.g. for headings that are command names
				titleCaseHeadings: z.boolean().optional(),
			}),
		}),
	}),
};
