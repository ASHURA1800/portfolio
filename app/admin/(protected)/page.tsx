import type { ReactNode } from 'react';
import {
  db,
  projects,
  blogs,
  certifications,
  contacts,
  skills,
  experience,
} from '@/lib/db';
import Link from 'next/link';
import { Rocket, Wrench, Briefcase, Award, Mail } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface Stats {
  projects: number;
  blogs: number;
  certifications: number;
  contacts: number;
  skills: number;
  experience: number;
}

async function getStats(): Promise<Stats> {
  try {
    const [projectsCount, blogsCount, certsCount, contactsCount, skillsCount, expCount] =
      await Promise.all([
        db.$count(projects),
        db.$count(blogs),
        db.$count(certifications),
        db.$count(contacts),
        db.$count(skills),
        db.$count(experience),
      ]);
    return {
      projects: projectsCount,
      blogs: blogsCount,
      certifications: certsCount,
      contacts: contactsCount,
      skills: skillsCount,
      experience: expCount,
    };
  } catch {
    console.error('[Admin Dashboard] Failed to load stats');
    return { projects: 0, blogs: 0, certifications: 0, contacts: 0, skills: 0, experience: 0 };
  }
}

interface StatCardProps {
  label: string;
  value: number;
  icon: ReactNode;
  href?: string | null;
  color: string;
}

function StatCard({ label, value, icon, href, color }: StatCardProps) {
  const card = (
    <div
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '1.5rem',
        border: '2px solid rgba(43, 53, 96, 0.1)',
        transition: 'transform 0.15s, box-shadow 0.15s',
        cursor: href ? 'pointer' : 'default',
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
    </div>
  );

  if (href) {
    return (
      <Link href={href} style={{ textDecoration: 'none' }}>
        {card}
      </Link>
    );
  }
  return card;
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const primaryStats = [
    { key: 'projects', label: 'Projects', value: stats.projects, icon: <Rocket size={20} />, href: '/admin/projects', color: '#e3350d' },
    { key: 'skills', label: 'Skills', value: stats.skills, icon: <Wrench size={20} />, href: '/admin/skills', color: '#3d7dca' },
    { key: 'experience', label: 'Experience', value: stats.experience, icon: <Briefcase size={20} />, href: '/admin/experience', color: '#ffcb05' },
    { key: 'certifications', label: 'Certifications', value: stats.certifications, icon: <Award size={20} />, href: '/admin/certifications', color: '#2fa36b' },
    { key: 'blogs', label: 'Blog Posts', value: stats.blogs, icon: <Mail size={20} />, href: null, color: '#9333ea' },
    { key: 'messages', label: 'Messages', value: stats.contacts, icon: <Mail size={20} />, href: null, color: '#ec4899' },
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
        {/* Pokeball decoration */}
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
        <div
          style={{
            position: 'relative',
            zIndex: 1,
          }}
        >
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'white', margin: '0 0 0.5rem', letterSpacing: '-0.02em' }}>
            Welcome back, Trainer!
          </h1>
          <p style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,0.9)', margin: 0, fontWeight: 500 }}>
            Here&apos;s what&apos;s happening with your Pokédex today.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#2b3560', marginBottom: '1rem' }}>
          Your Stats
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

      {/* Quick Actions */}
      <div
        style={{
          background: 'white',
          borderRadius: '24px',
          padding: '2rem',
          border: '2px solid rgba(43, 53, 96, 0.1)',
        }}
      >
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#2b3560', marginBottom: '1.5rem' }}>
          Quick Actions
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <Link
            href="/admin/projects"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1rem',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #f0f4f8 0%, #e8eef3 100%)',
              textDecoration: 'none',
              transition: 'transform 0.15s',
            }}
          >
            <div
              style={{
                width: '2.5rem',
                height: '2.5rem',
                borderRadius: '12px',
                background: '#e3350d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              <Rocket size={18} />
            </div>
            <span style={{ color: '#2b3560', fontWeight: 600 }}>Add Project</span>
          </Link>
          <Link
            href="/admin/skills"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1rem',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #f0f4f8 0%, #e8eef3 100%)',
              textDecoration: 'none',
            }}
          >
            <div
              style={{
                width: '2.5rem',
                height: '2.5rem',
                borderRadius: '12px',
                background: '#3d7dca',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              <Wrench size={18} />
            </div>
            <span style={{ color: '#2b3560', fontWeight: 600 }}>Add Skill</span>
          </Link>
          <Link
            href="/admin/profile"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1rem',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #f0f4f8 0%, #e8eef3 100%)',
              textDecoration: 'none',
            }}
          >
            <div
              style={{
                width: '2.5rem',
                height: '2.5rem',
                borderRadius: '12px',
                background: '#ffcb05',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              <Award size={18} />
            </div>
            <span style={{ color: '#2b3560', fontWeight: 600 }}>Edit Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
