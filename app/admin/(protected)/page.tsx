import type { ReactNode } from 'react';
import {
  db,
  projects,
  certifications,
  skills,
  experience,
} from '@/lib/db';
import Link from 'next/link';
import { Rocket, Wrench, Briefcase, Award } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface Stats {
  projects: number;
  certifications: number;
  skills: number;
  experience: number;
}

async function getStats(): Promise<Stats> {
  try {
    const [projectsCount, certsCount, skillsCount, expCount] = await Promise.all([
      db.$count(projects),
      db.$count(certifications),
      db.$count(skills),
      db.$count(experience),
    ]);
    return {
      projects: projectsCount,
      certifications: certsCount,
      skills: skillsCount,
      experience: expCount,
    };
  } catch {
    console.error('[Admin Dashboard] Failed to load stats');
    return { projects: 0, certifications: 0, skills: 0, experience: 0 };
  }
}

interface StatCardProps {
  label: string;
  value: number;
  icon: ReactNode;
  href: string;
  color: string;
}

function StatCard({ label, value, icon, href, color }: StatCardProps) {
  return (
    <Link
      href={href}
      style={{
        display: 'block',
        background: 'white',
        borderRadius: '16px',
        padding: '1.5rem',
        border: '2px solid rgba(43, 53, 96, 0.1)',
        textDecoration: 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
        <div
          style={{
            width: '2.5rem',
            height: '2.5rem',
            borderRadius: '12px',
            background: color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
          }}
        >
          {icon}
        </div>
        <span style={{ fontSize: '0.875rem', color: '#6c7791', fontWeight: 500 }}>{label}</span>
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 800, color: '#2b3560', letterSpacing: '-0.02em' }}>
        {value}
      </div>
    </Link>
  );
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const primaryStats = [
    { key: 'projects', label: 'Projects', value: stats.projects, icon: <Rocket size={20} />, href: '/admin/projects', color: '#e3350d' },
    { key: 'skills', label: 'Skills', value: stats.skills, icon: <Wrench size={20} />, href: '/admin/skills', color: '#3d7dca' },
    { key: 'experience', label: 'Experience', value: stats.experience, icon: <Briefcase size={20} />, href: '/admin/experience', color: '#ffcb05' },
    { key: 'certifications', label: 'Certifications', value: stats.certifications, icon: <Award size={20} />, href: '/admin/certifications', color: '#2fa36b' },
  ];

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Hero Section */}
      <div
        style={{
          background: 'linear-gradient(135deg, #e3350d 0%, #ff4d2a 100%)',
          borderRadius: '24px',
          padding: '2.5rem',
          marginBottom: '2rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: 'linear-gradient(180deg, white 0%, white 50%, #e3350d 50%, #e3350d 100%)',
            border: '6px solid rgba(255,255,255,0.2)',
            opacity: 0.15,
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'white', margin: '0 0 0.5rem', letterSpacing: '-0.02em' }}>
            Welcome back, Trainer!
          </h1>
          <p style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,0.9)', margin: 0, fontWeight: 500 }}>
            Pick a section below to update your portfolio.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#2b3560', marginBottom: '1rem' }}>
          Your content
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1rem',
          }}
        >
          {primaryStats.map(({ key, ...stat }) => (
            <StatCard key={key} {...stat} />
          ))}
        </div>
      </div>
    </div>
  );
}
