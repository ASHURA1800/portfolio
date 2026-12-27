import type { Metadata } from "next";
import { getProfile, getSkills, getExperience, getProjects, getCertifications, getRoadmap } from "@/lib/content";
import DetailsClient from "./DetailsClient";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return {
    title: `${profile.name || "Portfolio"} · Details`,
    description: profile.bio || undefined,
  };
}

export default async function DetailsPage() {
  const [profile, skills, experience, projects, certifications, roadmap] = await Promise.all([
    getProfile(),
    getSkills(),
    getExperience(),
    getProjects(),
    getCertifications(),
    getRoadmap(),
  ]);

  return (
    <DetailsClient
      profile={profile}
      skills={skills}
      experience={experience}
      projects={projects}
      certifications={certifications}
      roadmap={roadmap}
    />
  );
}
