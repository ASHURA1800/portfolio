import Link from "next/link";
import TrainerCard from "@/components/layout/TrainerCard";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";
import {
  getProfile,
  getSkills,
  getExperience,
  getFeaturedProjects,
} from "@/lib/content";
import { getSocials } from "@/lib/content/socials";
import PokeballLanding from "@/components/ui/PokeballLanding";
import ExperienceTabs from "@/components/sections/ExperienceTabs";
import { Suspense } from "react";

export const revalidate = 60;

export default async function Home() {
  const [profile, skills, experience, projects] = await Promise.all([
    getProfile(),
    getSkills(),
    getExperience(),
    getFeaturedProjects(),
  ]);

  const socials = getSocials(profile);

  const earliestStart = experience.reduce<number | null>((min, e) => {
    const year = new Date(e.start_date).getFullYear();
    if (Number.isNaN(year)) return min;
    return min === null ? year : Math.min(min, year);
  }, null);
  
  const yearsExperience = earliestStart
    ? Math.max(1, new Date().getFullYear() - earliestStart)
    : null;

  const stats = [
    yearsExperience !== null && { 
      value: yearsExperience, 
      suffix: '+', 
      label: 'Years' 
    },
    projects.length > 0 && { 
      value: projects.length, 
      suffix: '+', 
      label: 'Projects' 
    },
    skills.length > 0 && { 
      value: skills.length, 
      suffix: '+', 
      label: 'Skills' 
    },
  ].filter(Boolean) as Array<{ value: number; suffix?: string; label: string }>;

  return (
    <>
      <PersonJsonLd profile={profile} socials={socials} />
      
      <PokeballLanding />
      
      <div id="poke-info">
        <div className="page-in" aria-hidden="true" />
        
        <div className="scene" aria-hidden="true">
          <div className="cloud c1" />
          <div className="cloud c2" />
          <div className="cloud c3" />
          <div className="cloud c4" />
        </div>

        <div className="site">
          <div className="site-top">
            <Link href="/" className="pdx-back">
              <span className="pdx-back-arrow">←</span>
              Home
            </Link>
          </div>

          <Suspense fallback={<div className="side">Loading...</div>}>
            <TrainerCard 
              profile={profile} 
              socials={socials} 
              stats={stats} 
            />
          </Suspense>

          <main className="main">
            <section className="sec reveal">
              <h2 className="sec-title">About Me</h2>
              <p className="pdx-lead">{profile?.bio || "Full Stack Developer passionate about building robust, scalable applications with modern web technologies."}</p>
            </section>

            <section className="sec reveal">
              <h2 className="sec-title">Projects</h2>
              <div className="pdx-projects">
                {projects.slice(0, 4).map((project) => (
                  <a 
                    key={project.id} 
                    href={project.live_url || project.github_url || "#"} 
                    className="pdx-proj"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <h4>{project.title}</h4>
                    <p>{project.description || project.subtitle}</p>
                    <span className="pdx-proj-arrow">↗</span>
                  </a>
                ))}
              </div>
            </section>

            <section className="sec reveal">
              <h2 className="sec-title">Skills</h2>
              <div className="pdx-chips">
                {skills.map((skill) => (
                  <span key={skill.name} className="pdx-chip">
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>

            <ExperienceTabs experience={experience} />

            <section className="sec reveal">
              <h2 className="sec-title">Contact</h2>
              <p className="pdx-lead">
                Interested in working together? Reach out via{' '}
                <a href={socials.find(s => s.platform === 'email')?.href || 'mailto:sagarsamanta8261@gmail.com'}>
                  Email
                </a>{' '}
                or connect on{' '}
                <a href={socials.find(s => s.platform === 'linkedin')?.href || '#'} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>.
              </p>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}