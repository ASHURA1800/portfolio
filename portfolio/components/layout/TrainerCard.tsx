import type { Profile, Social } from '@/types';

interface TrainerCardProps {
  profile: Profile | null;
  socials: Social[];
  stats: Array<{ value: number; suffix?: string; label: string }>;
}

export default function TrainerCard({ profile, socials, stats }: TrainerCardProps) {
  const emailSocial = socials.find(s => s.platform === 'email');
  const githubSocial = socials.find(s => s.platform === 'github');
  const linkedinSocial = socials.find(s => s.platform === 'linkedin');

  return (
    <aside className="side">
      <div className="side-tag">
        <span className="mini-ball" />
        TRAINER CARD
      </div>
      
      <div className="side-hero">
        <div className="side-shadow" />
        <div className="side-avatar">
          <div className="pdx-photo">
            {profile?.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.avatar} alt={profile.name || "Sagar Samanta"} />
            ) : (
              <span>{(profile?.name || "Sagar Samanta").split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}</span>
            )}
          </div>
        </div>
      </div>

      <h2 className="side-name">{profile?.name || "Sagar Samanta"}</h2>
      <p className="side-role">{profile?.title || "Full Stack Developer"}</p>
      <p className="side-tagline">
        {profile?.bio || "Building robust, scalable applications with modern web technologies."}
      </p>

      {stats.length > 0 && (
        <div className="side-block">
          <span className="side-label">Stats</span>
          <div className="side-facts">
            {stats.map((stat, i) => (
              <span key={i}>
                <i>⭐</i> {stat.value}{stat.suffix} {stat.label}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="side-block">
        <span className="side-label">Connect</span>
        <div className="side-links">
          {githubSocial && (
            <a href={githubSocial.href} target="_blank" rel="noopener noreferrer">
              GitHub <span>↗</span>
            </a>
          )}
          {linkedinSocial && (
            <a href={linkedinSocial.href} target="_blank" rel="noopener noreferrer">
              LinkedIn <span>↗</span>
            </a>
          )}
          {emailSocial && (
            <a href={emailSocial.href}>
              Email <span>✉</span>
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}