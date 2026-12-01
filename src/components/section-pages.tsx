'use client';

import AboutSection from '@/components/about-section';
import SkillsSection from '@/components/skills-section';
import ProjectsSection from '@/components/projects-section';
import ExperienceSection from '@/components/experience-section';
import EducationSection from '@/components/education-section';
import PostSection from '@/components/post-section';
import { usePortfolio } from '@/components/portfolio-provider';
import type { AboutBackground } from '@/lib/about-background';

// Connects each section to the shared, admin-editable portfolio content.

export function AboutPage({ background }: { background?: AboutBackground | null }) {
  const [aboutMe, setAboutMe] = usePortfolio().aboutMe;
  return (
    // Stretches to fill <main> so the About background covers the whole content area.
    <div className="w-full flex-1 flex flex-col">
      <AboutSection aboutMe={aboutMe} setAboutMe={setAboutMe} background={background} />
    </div>
  );
}

export function SkillsPage() {
  const { skills: [skills, setSkills], skillIcons: [skillIcons, setSkillIcons] } = usePortfolio();
  return (
    <div className="w-full">
      <SkillsSection skills={skills} setSkills={setSkills} skillIcons={skillIcons} setSkillIcons={setSkillIcons} />
    </div>
  );
}

export function ProjectsPage({ initialPage }: { initialPage?: number }) {
  const [projects, setProjects] = usePortfolio().projects;
  return (
    <div className="w-full">
      <ProjectsSection projects={projects} setProjects={setProjects} initialPage={initialPage} />
    </div>
  );
}

export function ExperiencePage() {
  const [experience, setExperience] = usePortfolio().experience;
  return (
    <div className="w-full">
      <ExperienceSection experience={experience} setExperience={setExperience} />
    </div>
  );
}

export function EducationPage() {
  const [education, setEducation] = usePortfolio().education;
  return (
    <div className="w-full">
      <EducationSection education={education} setEducation={setEducation} />
    </div>
  );
}

export function PostsPage({ initialPage }: { initialPage?: number }) {
  const [posts, setPosts] = usePortfolio().posts;
  return (
    <div className="w-full">
      <PostSection posts={posts} setPosts={setPosts} initialPage={initialPage} />
    </div>
  );
}
