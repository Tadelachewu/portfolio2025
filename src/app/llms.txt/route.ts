import { experience, education, posts, projects } from '@/app/portfolio-data';
import { FAQS, PROFILE_SUMMARY, QUICK_FACTS } from '@/lib/profile';
import { NAME_AMHARIC, SITE_URL, SOCIAL_LINKS } from '@/lib/site';
import { FAVORITES, PEOPLE, TECH_ASPIRATIONS } from '@/lib/universe';

// /llms.txt: a plain-text guide to this site for AI assistants (format from llmstxt.org).
// Built from the same data as the pages, so it stays current when projects or posts change.
export const dynamic = 'force-static';

function absolute(url: string) {
  return url.startsWith('http') ? url : `${SITE_URL}${url}`;
}

export function GET() {
  const realLink = (url?: string) => (url && url !== '#' ? url : undefined);

  const lines = [
    `# Tadele Mesfin (${NAME_AMHARIC})`,
    '',
    `> ${PROFILE_SUMMARY}`,
    '',
    '## Quick facts',
    '',
    ...QUICK_FACTS.map((fact) => `- ${fact.label}: ${fact.value}`),
    '',
    '## Pages',
    '',
    `- [Home](${SITE_URL}/): Introduction and links to every section`,
    `- [About](${SITE_URL}/about): Summary, quick facts and frequently asked questions`,
    `- [Skills](${SITE_URL}/skills): Technical skills by category`,
    `- [Projects](${SITE_URL}/projects): Web, mobile, AI and bot projects with live links and source code`,
    `- [Experience](${SITE_URL}/experience): Work history`,
    `- [Education](${SITE_URL}/education): Degree and training`,
    `- [News & Ideas](${SITE_URL}/posts): Articles`,
    `- [My Personal Universe](${SITE_URL}/universe): Favorites and aspirations (people and technology that inspire Tadele)`,
    `- [Contact](${SITE_URL}/contact): Email, phone, social links and contact form`,
    '',
    '## Experience',
    '',
    ...experience.map((job) => `- ${job.role}, ${job.company} (${job.duration}): ${job.responsibilities.join('; ')}`),
    '',
    '## Education',
    '',
    ...education.map((edu) => `- ${edu.degree}, ${edu.institution} (${edu.year})${edu.cgpa ? `, CGPA ${edu.cgpa}` : ''}`),
    '',
    '## Projects',
    '',
    ...projects.map((project) => {
      const links = [
        realLink(project.live) && `${project.liveLabel ?? 'Live'}: ${realLink(project.live)}`,
        realLink(project.github) && `Source: ${realLink(project.github)}`,
        project.private && 'Internal NIB Bank system; the code and the app are private',
      ].filter(Boolean);
      return `- ${project.title}: ${project.description} Tech: ${project.tech.join(', ')}.${links.length ? ` ${links.join(' | ')}` : ''}`;
    }),
    '',
    '## Articles',
    '',
    ...posts.map((post) => `- [${post.title}](${absolute(`/posts/${post.slug}`)}) (${post.date}): ${post.description}`),
    '',
    '## My Personal Universe',
    '',
    'Favorites:',
    ...FAVORITES.map((fav) => `- ${fav.title}: ${fav.description}${fav.items.length ? ` (${fav.items.join(', ')})` : ''}`),
    '',
    'Aspirations, people:',
    ...PEOPLE.map((person) => `- ${person.name} (${person.nameAmharic}), ${person.role.toLowerCase()}: ${person.summary} What inspires Tadele: ${person.whyItMatters} ${person.wikipedia}`),
    '',
    'Aspirations, technology:',
    ...TECH_ASPIRATIONS.map((tech) => `- ${tech.title}: ${tech.summary}`),
    '',
    '## Frequently asked questions',
    '',
    ...FAQS.flatMap((faq) => [`### ${faq.question}`, '', faq.answer, '']),
    '## Profiles',
    '',
    ...SOCIAL_LINKS.map((url) => `- ${url}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
