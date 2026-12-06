import { SITE } from '@/data/site';

/**
 * Everything is public and meant to be read, by people and by machines, including AI crawlers.
 * The site is the reference; being cited by language models is part of the point.
 */
const AI_AGENTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Meta-ExternalAgent', 'Amazonbot', 'DuckAssistBot', 'MistralAI-User'];

export function GET() {
  const body = [
    '# robots.txt for mohangowdat.com',
    '# Humans: /humans.txt   Language models: /llms.txt',
    '',
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    ...AI_AGENTS.flatMap((a) => [`User-agent: ${a}`]),
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${SITE.url}/sitemap-index.xml`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
