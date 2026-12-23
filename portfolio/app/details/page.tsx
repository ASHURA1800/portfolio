'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function DetailsPage() {
  const [activeXp, setActiveXp] = useState(0);

  const experiences = [
    {
      company: 'American Express',
      role: 'Product Manager',
      date: 'Aug 2024 - Present · Bengaluru',
      details: [
        'Currently working on smoothening the merchant onboarding journey.',
        'Worked on an enterprise data-quality tool, end to end, in my last team.',
      ],
    },
    {
      company: 'Sprinto',
      role: 'Associate PM, Founding',
      date: 'Jan 2023 - Aug 2024 · Bengaluru',
      details: [
        'Scaled products 0→1, then 1→X; owned the compliance-automation roadmap.',
        'Drove activation and product-led growth as the company went Series A → B.',
        'Learned good culture isn\'t a perk; it\'s what makes hard work sustainable.',
      ],
    },
    {
      company: 'Springworks',
      role: 'Associate Product Manager',
      date: 'Apr 2022 - Dec 2022 · Bengaluru',
      details: [
        'Improved HR-tech products through user interviews.',
        'Independently owned solutioning, wireframing, grooming, and testing.',
        'Grew fast in a high-chaos environment; left wiser and thoroughly burnt out.',
      ],
    },
    {
      company: 'Arthmate',
      role: 'Associate PM, Founding',
      date: 'Aug 2021 - Mar 2022 · Gurugram',
      details: [
        'First office job. Showed up on time and wore pants.',
        'Learned the fundamentals: PRDs, scrum, Jira tickets, and API docs.',
        'The silent sitter in every strategy meeting (for a while).',
      ],
    },
    {
      company: 'NimbleWork',
      role: 'Product Implementation Consultant',
      date: 'Feb 2021 - Jul 2021 · Bengaluru',
      details: [
        'Handled documentation, story-point estimation, and some coding.',
        'Made friends who wouldn\'t let me believe the imposter in my head.',
      ],
    },
  ];

  return (
    <main id="info" className="view is-active" style={{ position: 'relative', minHeight: '100vh' }}>
      <div className="page-in" aria-hidden="true" />

      <div className="scene" aria-hidden="true">
        <span className="cloud c1" />
        <span className="cloud c2" />
        <span className="cloud c3" />
        <span className="cloud c4" />
      </div>

      <div className="site">
        <div className="site-top">
          <Link href="/" className="pdx-back" aria-label="Back to grass">
            <span className="pdx-back-arrow">←</span> Back to Grass
          </Link>
        </div>

        <aside className="side">
          <div className="side-tag">
            <span className="mini-ball" />
            Pokémon Details
          </div>
          <div className="side-hero">
            <div className="side-shadow" aria-hidden="true" />
            <img 
              className="side-avatar" 
              src="/avatar.png" 
              alt="Sagar Samanta"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                const placeholder = document.getElementById('tcgPhoto');
                if (placeholder) placeholder.style.display = 'grid';
              }}
            />
            <div className="pdx-photo" id="tcgPhoto" style={{ display: 'none' }}>
              <span>★</span>
            </div>
            <div className="side-stats" aria-hidden="true">
              <span className="side-stat ht"><i>HT</i>5'11"</span>
              <span className="side-stat wt"><i>WT</i>67 kg</span>
            </div>
          </div>
          <h1 className="side-name">Sagar Samanta</h1>
          <p className="side-role">Software Engineer · Creator</p>
          <p className="side-tagline">Building products by day, making content by night.</p>

          <div className="side-facts">
            <span><i>📍</i>Bengaluru, India</span>
          </div>

          <div className="side-block">
            <span className="side-label">Skills</span>
            <div className="pdx-chips side-chips">
              <span className="pdx-chip">Next.js</span>
              <span className="pdx-chip">TypeScript</span>
              <span className="pdx-chip">React</span>
              <span className="pdx-chip">Node.js</span>
              <span className="pdx-chip">PostgreSQL</span>
              <span className="pdx-chip">Tailwind CSS</span>
            </div>
          </div>

          <div className="side-block">
            <span className="side-label">Links</span>
            <div className="side-links">
              <a href="https://github.com/ASHURA1800" target="_blank" rel="noopener">
                GitHub <span>↗</span>
              </a>
              <a href="https://linkedin.com/in/sagarsamanta" target="_blank" rel="noopener">
                LinkedIn <span>↗</span>
              </a>
              <a href="mailto:sagarsamanta8261@gmail.com">
                Email <span>↗</span>
              </a>
            </div>
          </div>
        </aside>

        <section className="main">
          <section className="sec">
            <h2 className="sec-title">About</h2>
            <p className="pdx-lead">
              I'm Sagar, a Software Engineer, content creator, builder, reader, and occasional DIY engineer.
            </p>
            <p className="pdx-lead" style={{ marginTop: '16px' }}>
              I like making complicated things simple and finding humour in the mildly chaotic experience of
              being an ambitious person who also just wants to sit at home, and read a book.
            </p>
            <p className="pdx-lead" style={{ marginTop: '16px' }}>
              Most of what I make lives somewhere between technology, creativity, work, adulthood, and
              figuring out how the hell to have a life outside your job.
            </p>
            <p className="pdx-lead" style={{ marginTop: '16px' }}>
              Want to talk? You can reach me by emailing{' '}
              <a href="mailto:sagarsamanta8261@gmail.com">sagarsamanta8261@gmail.com</a>.
            </p>
          </section>

          <section className="sec">
            <h2 className="sec-title">Experience</h2>
            <div className="xp" id="xp">
              <div className="xp-tabs" role="tablist">
                {experiences.map((exp, index) => (
                  <button
                    key={index}
                    className={`xp-co ${activeXp === index ? 'is-active' : ''}`}
                    onClick={() => setActiveXp(index)}
                  >
                    {exp.company}
                  </button>
                ))}
              </div>
              <div className="xp-details">
                {experiences.map((exp, index) => (
                  <div
                    key={index}
                    className={`xp-detail ${activeXp === index ? 'is-active' : ''}`}
                  >
                    <h4>{exp.role} <span>@ {exp.company}</span></h4>
                    <p className="xp-date">{exp.date}</p>
                    <ul>
                      {exp.details.map((detail, i) => (
                        <li key={i}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="sec">
            <h2 className="sec-title">Side Quests</h2>
            <div className="pdx-projects">
              <a className="pdx-proj" href="https://github.com/ASHURA1800" target="_blank" rel="noopener">
                <div>
                  <h4>GitHub</h4>
                  <p>My main character arc, aka P0. Open source contributions and personal projects.</p>
                </div>
                <span className="pdx-proj-arrow">↗</span>
              </a>
              <a className="pdx-proj" href="https://linkedin.com/in/sagarsamanta" target="_blank" rel="noopener">
                <div>
                  <h4>LinkedIn</h4>
                  <p>Professional updates, articles, and networking with fellow developers.</p>
                </div>
                <span className="pdx-proj-arrow">↗</span>
              </a>
              <a className="pdx-proj" href="https://github.com/ASHURA1800/LifeAdmin" target="_blank" rel="noopener">
                <div>
                  <h4>LifeAdmin</h4>
                  <p>A personal productivity and life management application built with Tauri 2.</p>
                </div>
                <span className="pdx-proj-arrow">↗</span>
              </a>
              <a className="pdx-proj" href="https://github.com/ASHURA1800/devpilot-mcp" target="_blank" rel="noopener">
                <div>
                  <h4>DevPilot MCP</h4>
                  <p>A local-first engineering intelligence platform for software developers.</p>
                </div>
                <span className="pdx-proj-arrow">↗</span>
              </a>
            </div>
          </section>
        </section>
      </div>

      <footer className="pfoot">
        <div className="pfoot-cta">
          <p className="pfoot-title">Gotta catch 'em all</p>
          <p className="pfoot-sub">Every visitor leaves a Pokémon behind. Add yours to the crowd.</p>
          <button className="pfoot-btn" disabled>＋ Drop a Pokémon</button>
          <span className="pfoot-count">1 trainer stopped by</span>
        </div>
        <div className="pfoot-ground" aria-hidden="true" />
      </footer>

      <footer className="legal">
        <p>Pokémon © Nintendo, Game Freak &amp; The Pokémon Company. An unofficial fan project.</p>
        <p>© 2026 Sagar Samanta. Writing, art &amp; code are mine, made with love. No personal data collected.</p>
        <p className="legal-sign">ASHURA1800 💛</p>
      </footer>
    </main>
  );
}