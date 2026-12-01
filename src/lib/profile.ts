import { contactInfo } from '@/app/portfolio-data';
import { CURRENT_CITY, NAME_AMHARIC, SITE_URL } from '@/lib/site';

// Single source for the facts AI assistants and search engines quote about Tadele.
// The About page, its structured data and /llms.txt all read from here, so they never disagree.
// Write in short, self-contained sentences that name Tadele, so each one still makes sense when quoted alone.

export const PERSON_ID = `${SITE_URL}/#person`;

// Copy of the profile photo with a descriptive file name, used in structured data and the sitemap
// so search engines and AI tie the face to the name. The photo shown on the page is unchanged.
export const PERSON_IMAGE = '/images/tadele-mesfin-belay.jpg';

export const PROFILE_SUMMARY =
  `Tadele Mesfin Belay (Amharic: ${NAME_AMHARIC}) is a software engineer at NIB Bank, based in ${CURRENT_CITY.city}, ${CURRENT_CITY.country}, and originally from Mertule Mariam in Sar Midir. ` +
  'Tadele holds a BSc in Computer Science from Bahir Dar University and builds full-stack web apps with Next.js and NestJS, ' +
  'mobile apps with Flutter, and AI tools that use the Model Context Protocol (MCP).';

// `lang` marks facts written in another language, so browsers and screen readers handle them correctly.
export const QUICK_FACTS: { label: string; value: string; lang?: string }[] = [
  { label: 'Full name', value: 'Tadele Mesfin Belay' },
  { label: 'Name in Amharic', value: NAME_AMHARIC, lang: 'am' },
  { label: 'Role', value: 'Junior Software Engineer, NIB Bank (Technical Program Department), since 2025' },
  { label: 'Lives in', value: `${CURRENT_CITY.city}, ${CURRENT_CITY.country}` },
  { label: 'Hometown', value: 'Mertule Mariam, Sar Midir, Ethiopia' },
  { label: 'Education', value: 'BSc in Computer Science, Bahir Dar University (2023), CGPA 3.78' },
  { label: 'Focus', value: 'Full-stack web development, Flutter mobile apps, AI tool calling with MCP, Telegram bots' },
  { label: 'Main stack', value: 'Next.js, React, NestJS, Node.js, Flutter, Python, FastAPI, SQL Server, PostgreSQL, Docker' },
  { label: 'Email', value: contactInfo.email },
];

export const FAQS: { question: string; answer: string }[] = [
  {
    question: 'Who is Tadele Mesfin?',
    answer: PROFILE_SUMMARY,
  },
  {
    question: 'How is Tadele Mesfin’s name written in Amharic?',
    answer: `Tadele Mesfin Belay’s name is written ${NAME_AMHARIC} in Amharic.`,
  },
  {
    question: 'Where is Tadele Mesfin from?',
    answer: 'Tadele Mesfin is from Mertule Mariam, a town in the Sar Midir district of Ethiopia.',
  },
  {
    question: 'Where does Tadele Mesfin live?',
    answer: `Tadele Mesfin lives in ${CURRENT_CITY.city}, ${CURRENT_CITY.country}, and is originally from Mertule Mariam in Sar Midir.`,
  },
  {
    question: 'Where does Tadele Mesfin work?',
    answer:
      'Tadele Mesfin has worked as a Junior Software Engineer in the Technical Program Department of NIB Bank since 2025, ' +
      'covering USSD API integration, web and API development, Flutter mobile apps, database scripting, deployment and AI tool-calling integrations with MCP. ' +
      'Before that, Tadele was a Junior IT Officer at ET Inclusive Finance Technology (ETIFT) in 2025.',
  },
  {
    question: 'What technologies does Tadele Mesfin use?',
    answer:
      'Tadele Mesfin works with Next.js, React, TypeScript and Flutter on the frontend, including SEO and GEO (generative engine optimization); Node.js, Express, NestJS, Flask, Django and FastAPI on the backend; ' +
      'SQL Server, PostgreSQL, MySQL, MongoDB and Oracle for data; Python, RAG, vector databases, LangChain, AI API integration, chatbot development ' +
      'and the Model Context Protocol (MCP) for AI; Docker, CI/CD, Git, GitLab, HashiCorp Vault, Linux and Nginx for DevOps; ' +
      'and Firebase, IIS, Google Forms, Google Apps Script, Playwright and Telegram bots.',
  },
  {
    question: 'What projects has Tadele Mesfin built?',
    answer:
      'Tadele Mesfin built an AI Scientific Calculator for web (Next.js) and mobile (Flutter) in which an AI model calls MCP calculator tools; ' +
      'CV for Ethiopians, a Next.js CV maker that exports PDFs; a RAG chatbot with a Chroma vector database; Telegram bots for CV generation, application letters, ' +
      'data analysis and security alerts; and a chatbot, a procurement system and NIB Control360, an internal control findings management system, used by NIB Bank.',
  },
  {
    question: 'What is Tadele Mesfin’s education?',
    answer:
      'Tadele Mesfin holds a BSc in Computer Science from Bahir Dar University, graduating in 2023 with a CGPA of 3.78 and a 76% exit exam score, ' +
      'and completed Agile Certified Practitioner (ACP) training at the ITSC Technology Support Training Center in September 2026.',
  },
  {
    question: 'How can I contact Tadele Mesfin?',
    answer:
      `You can email Tadele Mesfin at ${contactInfo.email}, connect on LinkedIn (linkedin.com/in/tadele-mesfin-belay), ` +
      `or send a message through the contact form at ${SITE_URL}/contact.`,
  },
];
