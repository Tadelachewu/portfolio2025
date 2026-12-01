import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const DISALLOW = ['/login', '/api/'];

// Search and AI assistant crawlers, named explicitly so the site stays open to them even if
// the default rule changes. A crawler that matches a named group ignores the '*' group,
// so each group repeats the same disallow list.
const AI_CRAWLERS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',        // OpenAI / ChatGPT
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',   // Anthropic / Claude
  'PerplexityBot', 'Perplexity-User',               // Perplexity
  'Google-Extended',                                // Google Gemini and AI features
  'Bingbot',                                        // Bing, Copilot and ChatGPT search results
  'Applebot', 'Applebot-Extended',                  // Apple / Siri
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      { userAgent: AI_CRAWLERS, allow: '/', disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
