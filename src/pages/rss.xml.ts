import { newestFirst } from '@/lib/text';
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '@/data/site';

export async function GET(context: APIContext) {
  const notes = (await getCollection('notes', (n) => !n.data.draft)).sort(newestFirst);
  return rss({
    title: `${SITE.name} · Notes`,
    description: 'An essay every two weeks on the data and context layer enterprise AI runs on. Each one ends with a decision.',
    site: context.site ?? SITE.url,
    trailingSlash: false,
    items: notes.map((n) => ({
      title: n.data.title,
      description: n.data.description,
      pubDate: n.data.published,
      link: `/notes/${n.id}`,
      categories: [n.data.cluster],
      author: `${SITE.email} (${SITE.name})`,
    })),
    customData: `<language>en-gb</language><copyright>© ${new Date().getUTCFullYear()} ${SITE.name}</copyright>`,
  });
}
