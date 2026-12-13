/** Reading time in minutes at 230 words a minute, never less than one. */
export const readingTime = (md: string) => Math.max(1, Math.round(md.split(/\s+/).filter(Boolean).length / 230));

/** Plain text from Markdown, for llms-full.txt and feeds. */
export const mdToText = (md: string) =>
  md
    .replace(/^<div data-fig="[^"]+"><\/div>$/gm, '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)')
    .replace(/[*_`]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

type Dated = { data: { published: Date; thesis?: number } };
/** Notes newest first. Essays published on the same day run in thesis order, the later thesis first. */
export const newestFirst = (a: Dated, b: Dated) => +b.data.published - +a.data.published || (b.data.thesis ?? 0) - (a.data.thesis ?? 0);
