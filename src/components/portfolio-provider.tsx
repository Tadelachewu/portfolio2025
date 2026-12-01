'use client';

import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { useRouter } from 'next/navigation';
import { skills as initialSkills, projects as initialProjects, experience as initialExperience, education as initialEducation, posts as initialPosts, skillIcons as initialSkillIcons, aboutMe as initialAboutMe } from '@/app/portfolio-data';
import { SECTIONS, sectionHref } from '@/lib/sections';

type State<T> = [T, Dispatch<SetStateAction<T>>];

type PortfolioContextType = {
  skills: State<typeof initialSkills>;
  skillIcons: State<typeof initialSkillIcons>;
  projects: State<typeof initialProjects>;
  experience: State<typeof initialExperience>;
  education: State<typeof initialEducation>;
  posts: State<typeof initialPosts>;
  aboutMe: State<string>;
};

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

// Holds the portfolio content for every section page. It lives in the (site) layout, which stays
// mounted while visitors move between pages, so admin edits survive navigation like they did
// when all sections were on one page.
export function PortfolioProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const value: PortfolioContextType = {
    skills: useState(initialSkills),
    skillIcons: useState(initialSkillIcons),
    projects: useState(initialProjects),
    experience: useState(initialExperience),
    education: useState(initialEducation),
    posts: useState(initialPosts),
    aboutMe: useState<string>(initialAboutMe),
  };

  // Old links used hashes (/#projects); send them to the section's own page.
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (window.location.pathname === '/' && hash !== 'home' && (SECTIONS as string[]).includes(hash)) {
      router.replace(sectionHref(hash as (typeof SECTIONS)[number]));
    }
  }, [router]);

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
