"use client";

import { useState } from "react";
import Link from "next/link";
import type { Profile, Skill, Experience, Project, Certification, RoadmapItem } from "@/types";
import { PokemonThemeToggle } from "@/components/ui/PokemonThemeToggle";
import { SkillLogo } from "@/components/ui/SkillLogo";

interface DetailsClientProps {
  profile: Profile;
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  certifications: Certification[];
  roadmap: RoadmapItem[];
}

const ROADMAP_LABEL: Record<RoadmapItem["status"], string> = {
  done: "Done",
  "in-progress": "In progress",
  planned: "Planned",
};

const TYPE_BY_CATEGORY: Record<string, string> = {
  Frontend: "pdx-type--electric",
  Backend: "pdx-type--dragon",
  AI: "pdx-type--fairy",
  Database: "pdx-type--water",
  DevOps: "pdx-type--grass",
  Tools: "pdx-type--dark",
};

export default function DetailsClient({ profile, skills, experience, projects, certifications, roadmap }: DetailsClientProps) {
  const [activeCo, setActiveCo] = useState(0);
  const displayName = profile.name || "Sagar Samanta";
  const displayRole = profile.title || "Full Stack Developer · Builder";
  const tagline = profile.bio || "Building products by day, making content by night.";
  const avatar = profile.avatar || "/avatar.png";
  const email = profile.email || "";
  const aboutParagraphs = [
    profile.about.journey,
    profile.about.philosophy,
    profile.about.learning,
  ].filter((p) => p.trim().length > 0);
  const mission = profile.about.currentFocus || profile.about.philosophy || "Build fast, accessible products with clean types — and level up a little every day.";
  const quests = projects.slice(0, 6);

  return (
    <>
      <div className="page-in" aria-hidden="true"></div>

      <main id="info" className="view is-active">
        <div className="scene" aria-hidden="true">
          <span className="cloud c1"></span>
          <span className="cloud c2"></span>
          <span className="cloud c3"></span>
          <span className="cloud c4"></span>
        </div>

        <div className="site">
          <div className="site-top">
            <Link href="/" className="pdx-back" aria-label="Back to grass">
              <span className="pdx-back-arrow">←</span> Back to Grass
            </Link>
            <PokemonThemeToggle className="pdx-theme-toggle--push" />
          </div>

          <aside className="side">
            <div className="side-tag"><span className="mini-ball"></span>Pokémon Details</div>
            <div className="side-hero">
              <div className="side-shadow" aria-hidden="true"></div>
              {/* Uploaded avatars are inline data URLs, which next/image cannot optimize. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="side-avatar"
                src={avatar}
                alt={displayName}
                decoding="async"
              />
              <div className="side-stats" aria-hidden="true">
                <span className="side-stat ht"><i>HT</i>{profile.height || "5'11\""}</span>
                <span className="side-stat wt"><i>WT</i>{profile.weight || "67 kg"}</span>
              </div>
            </div>
            <h1 className="side-name">{displayName}</h1>
            <p className="side-role">{displayRole}</p>
            <p className="side-tagline">{tagline}</p>

            <div className="side-facts">
              <span><i>📍</i>{profile.location || "India"}</span>
              <span><i>🎴</i>{profile.username ? `@${profile.username}` : "Trainer ID No. 1800"}</span>
              {profile.currentWork && <span><i>💼</i>{profile.currentWork}</span>}
            </div>

            <div className="side-block">
              <span className="side-label">Trainer Stats</span>
              <div className="trainer-stats">
                <div className="hp-row">
                  <span>HP</span>
                  <div className="hp-track"><div className="hp-fill hp-fill--green" style={{ width: '100%' }} /></div>
                  <b>100</b>
                </div>
                <div className="hp-row">
                  <span>EXP</span>
                  <div className="hp-track"><div className="hp-fill hp-fill--gold" style={{ width: '87%' }} /></div>
                  <b>87</b>
                </div>
              </div>
            </div>

            {skills.length > 0 && (
              <div className="side-block">
                <span className="side-label">Skills</span>
                <div className="pdx-chips side-chips">
                  {skills.slice(0, 8).map((skill) => (
                    <span
                      key={skill.id}
                      className={`pdx-chip pdx-type ${TYPE_BY_CATEGORY[skill.category] ?? "pdx-type--dark"}`}
                    >
                      <SkillLogo icon={skill.icon} name={skill.name} size={16} className="pdx-chip-logo" />
                      {skill.name}
                    </span>
                  ))}
                </div>
                {profile.skillsNote && <p className="side-note">{profile.skillsNote}</p>}
              </div>
            )}

            <div className="side-block">
              <span className="side-label">Links</span>
              <div className="side-links">
                {profile.github && <a href={profile.github} target="_blank" rel="noopener">GitHub <span>↗</span></a>}
                {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn <span>↗</span></a>}
                {profile.twitter && <a href={profile.twitter} target="_blank" rel="noopener">Twitter <span>↗</span></a>}
                {profile.website && <a href={profile.website} target="_blank" rel="noopener">Website <span>↗</span></a>}
                {profile.resume && <a href={profile.resume} target="_blank" rel="noopener">Résumé <span>↗</span></a>}
                {email && <a href={`mailto:${email}`}>Email <span>↗</span></a>}
              </div>
            </div>
          </aside>

          <section className="main">
            <section className="sec">
              <h2 className="sec-title">About</h2>
              {aboutParagraphs.map((para, i) => (
                <p key={i} className="pdx-lead" style={i === 0 ? undefined : { marginTop: 16 }}>
                  {para}
                </p>
              ))}
              {email && (
                <p className="pdx-lead" style={{ marginTop: 16 }}>
                  Want to talk? You can reach me by emailing{" "}
                  <a href={`mailto:${email}`}>{email}</a>.
                </p>
              )}
              {profile.contactNote && (
                <p className="pdx-lead" style={{ marginTop: 16 }}>{profile.contactNote}</p>
              )}

              <div className="mission-box">
                <strong>🎯 Current Mission</strong>
                <p>{mission}</p>
              </div>
            </section>

            {experience.length > 0 && (
            <section className="sec">
              <h2 className="sec-title">Experience</h2>
              {(
                <div className="xp" id="xp">
                  <div className="xp-tabs" role="tablist">
                    {experience.map((exp, i) => (
                      <button
                        key={exp.id}
                        className={`xp-co ${activeCo === i ? "is-active" : ""}`}
                        onClick={() => setActiveCo(i)}
                      >
                        {exp.role}
                      </button>
                    ))}
                  </div>
                  <div className="xp-details">
                    {experience.map((exp, i) => {
                      const bullets = (exp.impact?.length ? exp.impact : exp.description ? [exp.description] : []);
                      return (
                        <div key={exp.id} className={`xp-detail ${activeCo === i ? "is-active" : ""}`}>
                          <h4>{exp.role} <span>@ {exp.company}</span></h4>
                          <p className="xp-date">
                            {exp.start_date} - {exp.current ? "Present" : exp.end_date || "—"}
                            {exp.location ? ` · ${exp.location}` : ""}
                          </p>
                          {bullets.length > 0 && (
                            <ul>
                              {bullets.map((line, j) => <li key={j}>{line}</li>)}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
            )}

            <section className="sec">
              <h2 className="sec-title">Side Quests</h2>
              {quests.length === 0 ? (
                <div className="pdx-projects">
                  {profile.github && (
                    <a className="pdx-proj" href={profile.github} target="_blank" rel="noopener">
                      <div><h4>GitHub</h4><p>My main character arc, aka P0.</p></div>
                      <span className="pdx-proj-arrow">↗</span>
                    </a>
                  )}
                  {email && (
                    <a className="pdx-proj" href={`mailto:${email}`} target="_blank" rel="noopener">
                      <div><h4>Contact Me</h4><p>1:1 sessions or just saying hi, no gatekeeping.</p></div>
                      <span className="pdx-proj-arrow">↗</span>
                    </a>
                  )}
                </div>
              ) : (
                <div className="pdx-projects">
                  {quests.map((project) => {
                    const href = project.slug
                      ? `/projects/${project.slug}`
                      : project.live_url || project.github_url || profile.github || "#";
                    const external = !href.startsWith("/");
                    return (
                      <a
                        key={project.id}
                        className="pdx-proj"
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {project.image && (
                          <div className="pdx-proj-thumb">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={project.image} alt="" loading="lazy" />
                          </div>
                        )}
                        <div>
                          <h4>{project.title}</h4>
                          <p>{project.description || project.long_description || "Project"}</p>
                        </div>
                        <span className="pdx-proj-arrow">↗</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </section>

            {certifications.length > 0 && (
            <section className="sec">
              <h2 className="sec-title">Certifications</h2>
              <div className="pdx-certs">
                {certifications.map((cert) => {
                  const inner = (
                    <>
                      {cert.image && (
                        <div className="pdx-cert-thumb">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={cert.image} alt={cert.title} loading="lazy" />
                        </div>
                      )}
                      <div className="pdx-cert-head">
                        {!cert.image && (
                          <div className="pdx-cert-logo">
                            <span>{cert.icon || "🏆"}</span>
                          </div>
                        )}
                        <div className="pdx-cert-body">
                          <h4>{cert.title}</h4>
                          <p className="pdx-cert-meta">
                            {cert.issuer}
                            {cert.issued_date ? ` · ${cert.issued_date}` : ""}
                          </p>
                        </div>
                      </div>
                      {cert.description && <p className="pdx-cert-desc">{cert.description}</p>}
                    </>
                  );
                  return cert.credential_url ? (
                    <a
                      key={cert.id}
                      className="pdx-cert"
                      href={cert.credential_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={cert.id} className="pdx-cert">{inner}</div>
                  );
                })}
              </div>
            </section>
            )}

            {roadmap.length > 0 && (
            <section className="sec">
              <h2 className="sec-title">Roadmap</h2>
              <ul className="pdx-roadmap">
                {roadmap.map((item) => (
                  <li key={item.id} className="pdx-road-item">
                    <span className={`pdx-road-dot pdx-road-dot--${item.status}`} aria-hidden="true" />
                    <span className="pdx-road-task">{item.task}</span>
                    <span className={`pdx-road-status pdx-road-status--${item.status}`}>
                      {ROADMAP_LABEL[item.status] ?? item.status}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
            )}
          </section>
        </div>

        <footer className="legal">
          {profile.note && <p>{profile.note}</p>}
          <p>Pokémon © Nintendo, Game Freak &amp; The Pokémon Company. An unofficial fan project.</p>
          <p>© 2026 ASHURA1800. Writing, art &amp; code are mine, made with love. No personal data collected.</p>
          <p className="legal-sign">ASHURA1800 💛</p>
        </footer>
      </main>

      <style jsx global>{`
        :root {
          --red: #e3350d;
          --red-dark: #b4250a;
          --ink: #1a1a2e;
          --band: #212121;
          --card: #fffef7;
          --card-line: #2b2b3a;
          --gold: #ffcb05;
          --blue: #3d7dca;
          --grass-mid: #a8e07a;
        }

        *, *::before, *::after { box-sizing: border-box; }

        html, body {
          height: 100%;
          font-family: "Inter", "Segoe UI", system-ui, sans-serif;
          color: var(--ink);
          background: #7ac07a;
          -webkit-font-smoothing: antialiased;
        }

        .view {
          position: absolute;
          inset: 0;
          opacity: 0;
          visibility: hidden;
          transition: opacity .45s ease;
        }
        .view.is-active { opacity: 1; visibility: visible; }

        .page-in {
          position: fixed; inset: 0; background: #fff; z-index: 9999;
          pointer-events: none; animation: pageIn .5s ease-out forwards;
        }
        @keyframes pageIn { from { opacity: 1; } to { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .page-in { display: none; } }

        .scene { position: sticky; top: 0; height: 0; z-index: 0; pointer-events: none; }
        .cloud {
          position: absolute; width: 46px; height: 46px;
          background: #fff; border-radius: 50%; opacity: .9;
          filter: drop-shadow(0 8px 10px rgba(120,150,180,.18));
        }
        .cloud::before, .cloud::after {
          content: ""; position: absolute; background: #fff; border-radius: 50%;
        }
        .cloud::before { width: 62px; height: 62px; left: 24px; top: 8px; }
        .cloud::after  { width: 38px; height: 38px; left: -16px; top: 12px; }
        .cloud.c1 { top: 34px; left: 6%;  transform: scale(.9);  animation: drift 70s linear infinite; }
        .cloud.c2 { top: 74px; left: 42%; transform: scale(1.15); animation: drift 96s linear -22s infinite; }
        .cloud.c3 { top: 18px; left: 68%; transform: scale(.7);  animation: drift 60s linear -36s infinite; }
        .cloud.c4 { top: 104px; left: 86%; transform: scale(1);  animation: drift 112s linear -55s infinite; }
        @keyframes drift { from { margin-left: -180px; } to { margin-left: 105vw; } }

        .site {
          position: relative;
          z-index: 1;
          max-width: 1080px;
          margin: 0 auto;
          padding: 40px 32px 72px;
          display: grid;
          grid-template-columns: 330px 1fr;
          gap: 28px;
          align-items: start;
        }
        .site-top {
          grid-column: 1 / -1;
          display: flex; align-items: center; gap: 12px;
          margin-bottom: 2px;
        }
        .pdx-back {
          height: 42px; padding: 0 18px 0 14px; border-radius: 12px; border: none;
          background: #fff; color: #2b3560; font-size: 14px; font-weight: 600; cursor: pointer;
          display: inline-flex; align-items: center; gap: 9px; text-decoration: none;
          box-shadow: 0 6px 16px rgba(31,45,71,.08); transition: background .15s ease;
        }
        .pdx-back:hover { background: #f3f5f8; }
        .pdx-back-arrow { font-size: 18px; line-height: 1; }

        .side {
          position: sticky; top: 40px;
          background: #fff; border-radius: 24px; padding: 20px 24px 24px;
          box-shadow: 0 18px 46px rgba(31, 45, 71, .10);
          border: 1px solid rgba(43, 53, 96, .05);
          text-align: center;
        }
        .side-tag {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          font-size: 11px; font-weight: 800; letter-spacing: .14em;
          text-transform: uppercase; color: #9aa3b4; margin-bottom: 14px;
        }
        .mini-ball {
          width: 14px; height: 14px; border-radius: 50%;
          border: 2px solid #22252b; box-sizing: border-box;
          background: linear-gradient(180deg, #e3350d 0 42%, #22252b 42% 58%, #fff 58% 100%);
        }
        .side-hero {
          position: relative; overflow: hidden;
          height: 300px; border-radius: 18px; margin-bottom: 18px;
          background: linear-gradient(180deg, #bfe6f6 0%, #d6eef1 50%, #c7dd86 72%, #9cc84f 100%);
          display: grid; place-items: center;
        }
        .side-avatar {
          position: absolute; left: 50%; bottom: 0;
          height: 97%; width: auto; max-width: 94%;
          object-fit: contain; object-position: bottom;
          z-index: 1;
          transform-origin: 50% 100%;
          filter: drop-shadow(0 6px 8px rgba(0,0,0,.22));
          animation: idle 4.2s ease-in-out infinite;
        }
        @keyframes idle {
          0%, 100% { transform: translateX(-50%) translateY(0) rotate(-0.8deg); }
          50%      { transform: translateX(-50%) translateY(-6px) rotate(0.8deg); }
        }
        .side-shadow {
          position: absolute; left: 50%; bottom: 12px;
          width: 78px; height: 13px; border-radius: 50%;
          background: radial-gradient(ellipse, rgba(0,0,0,.30), rgba(0,0,0,0) 70%);
          z-index: 0;
          animation: idleShadow 4.2s ease-in-out infinite;
        }
        @keyframes idleShadow {
          0%, 100% { transform: translateX(-50%) scale(1);   opacity: .9; }
          50%      { transform: translateX(-50%) scale(.82); opacity: .6; }
        }
        .side-hero::before {
          content: ""; position: absolute; top: 26px; left: 26px; z-index: 0;
          width: 34px; height: 14px; background: #fff; border-radius: 12px; opacity: .9;
          box-shadow: 15px -5px 0 -2px #fff, 27px 1px 0 -4px #fff;
        }
        .side-hero::after {
          content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 34px; z-index: 0;
          background: linear-gradient(180deg, #86c14a, #6ba43a);
          -webkit-mask: radial-gradient(circle 7px at 7px 0, transparent 7px, #000 8px) 0 -7px / 14px 100% repeat-x;
                  mask: radial-gradient(circle 7px at 7px 0, transparent 7px, #000 8px) 0 -7px / 14px 100% repeat-x;
        }
        .side-stats {
          position: absolute; inset: 0; z-index: 3; pointer-events: none;
          opacity: 0; transition: opacity .22s ease;
        }
        .side-hero:hover .side-stats { opacity: 1; }
        .side-stat {
          position: absolute; top: 12px;
          display: inline-flex; align-items: baseline; gap: 5px;
          background: rgba(22, 32, 26, .66); color: #fff;
          font-family: "Poppins", sans-serif; font-weight: 700; font-size: 13px;
          padding: 5px 10px; border-radius: 999px;
          -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);
          transform: translateY(-5px); transition: transform .22s ease;
        }
        .side-hero:hover .side-stat { transform: translateY(0); }
        .side-stat i { font-style: normal; font-size: 10px; opacity: .7; font-weight: 800; letter-spacing: .05em; }
        .side-stat.ht { left: 12px; }
        .side-stat.wt { right: 12px; }
        .side-name {
          font-family: "Poppins", sans-serif; font-weight: 700;
          font-size: 23px; color: #2b3560;
        }
        .side-role { font-size: 14px; color: #9aa3b4; margin-top: 2px; }
        .side-tagline {
          font-size: 13.5px; line-height: 1.5; color: #6c7791;
          margin: 10px auto 0; max-width: 30ch;
        }
        .side-block { text-align: left; margin-top: 18px; }
        .side-label {
          display: block; font-size: 11px; font-weight: 800; letter-spacing: .12em;
          text-transform: uppercase; color: #aeb6c4; margin-bottom: 10px;
        }
        .side-chips { gap: 8px; display: flex; flex-wrap: wrap; justify-content: center; }
        .side-chips .pdx-chip { font-size: 12px; padding: 6px 11px; }
        .side-note {
          margin-top: 10px; font-size: 12px; line-height: 1.5;
          color: #6c7791; text-align: left;
        }
        .side-facts {
          display: flex; flex-direction: column; gap: 8px;
          margin: 18px 0 0; text-align: left;
        }
        .side-facts span {
          display: flex; align-items: center; gap: 10px;
          background: #f6f8fa; border-radius: 12px; padding: 11px 14px;
          font-size: 13.5px; font-weight: 600; color: #3b456a;
        }
        .side-facts i { font-style: normal; font-size: 15px; }

        /* Pokémon-style type pills */
        .pdx-type {
          color: #fff;
          box-shadow: 0 2px 0 rgba(26, 26, 46, .25);
          border: 2px solid rgba(26, 26, 46, .85);
          text-shadow: 0 1px 0 rgba(0, 0, 0, .25);
        }
        .pdx-type.pdx-type--water { background: #4f81e0; }
        .pdx-type.pdx-type--ice { background: #56b8c4; }
        .pdx-type.pdx-type--grass { background: #4fa94f; }
        .pdx-type.pdx-type--fairy { background: #e06b9b; }
        .pdx-type.pdx-type--electric { background: #e8b800; color: #1a1a2e; text-shadow: none; }
        .pdx-type.pdx-type--dragon { background: #6a3fd1; }
        .pdx-type.pdx-type--dark { background: #3b3b4f; }

        /* Trainer stats HP bars */
        .trainer-stats { display: flex; flex-direction: column; gap: 8px; }
        .hp-row { display: flex; align-items: center; gap: 8px; }
        .hp-row > span {
          font-size: 10px; font-weight: 800; color: #6c7791;
          width: 28px; letter-spacing: .04em;
        }
        .hp-row > b { font-size: 11px; color: #2b3560; width: 24px; text-align: right; }
        .hp-track {
          flex: 1; height: 8px; border-radius: 999px;
          background: #eef1f5; border: 1px solid rgba(43, 53, 96, .1); overflow: hidden;
        }
        .hp-fill { height: 100%; border-radius: 999px; transition: width .6s ease; }
        .hp-fill--green { background: linear-gradient(90deg, #2fa36b, #6fd08c); }
        .hp-fill--gold { background: linear-gradient(90deg, #e0a800, #ffcb05); }

        /* Current mission callout */
        .mission-box {
          margin-top: 18px; padding: 16px 18px; border-radius: 16px;
          background: linear-gradient(135deg, #fff6c9, #ffe680);
          border: 2px solid #1a1a2e;
          box-shadow: 3px 3px 0 rgba(26, 26, 46, .18);
        }
        .mission-box strong {
          display: block; margin-bottom: 4px;
          font-family: "Poppins", sans-serif; font-size: 14px; color: #1a1a2e;
        }
        .mission-box p { font-size: 14px; line-height: 1.6; color: #4a4560; margin: 0; }
        .side-links { display: flex; flex-direction: column; gap: 8px; }
        .side-links a {
          display: flex; justify-content: space-between; align-items: center;
          text-decoration: none; background: #f6f8fa; border-radius: 12px;
          padding: 12px 15px; font-weight: 600; color: #2b3560; font-size: 14px;
          transition: background .15s ease;
        }
        .side-links a:hover { background: #eef2f6; }
        .side-links a span { color: #b3bccb; }

        .main {
          display: flex; flex-direction: column; gap: 18px;
          background: none; box-shadow: none; border: none; padding: 0;
        }
        .sec {
          background: #fff; border-radius: 22px; padding: 22px 26px;
          box-shadow: 0 14px 36px rgba(31, 45, 71, .08);
          border: 1px solid rgba(43, 53, 96, .05);
        }
        .sec-title {
          display: flex; align-items: center; gap: 12px;
          font-family: "Poppins", sans-serif; font-weight: 700;
          font-size: 20px; color: #2b3560; margin-bottom: 18px;
        }
        .sec-title::before {
          content: ""; width: 19px; height: 19px; flex: 0 0 auto;
          border-radius: 50%; border: 2px solid #22252b; box-sizing: border-box;
          background:
            radial-gradient(circle at 50% 50%, #fff 0 20%, #22252b 21% 32%, rgba(0,0,0,0) 33%),
            linear-gradient(180deg, #e3350d 0 44%, #22252b 44% 56%, #fff 56% 100%);
        }
        .sec-title::after { content: ""; flex: 1; height: 1px; background: #eef1f5; }

        .xp { display: flex; gap: 24px; align-items: flex-start; }
        .xp-tabs {
          display: flex; flex-direction: column; flex: 0 0 148px;
          border-left: 2px solid #eef1f5;
        }
        .xp-co {
          text-align: left; border: none; background: none; cursor: pointer;
          font-family: "Inter", sans-serif; font-size: 14px; font-weight: 600; color: #9aa3b4;
          padding: 11px 16px; margin-left: -2px; border-left: 2px solid transparent;
          white-space: nowrap; transition: color .15s, border-color .15s, background .15s;
        }
        .xp-co:hover { color: #2b3560; background: #f6f8fa; }
        .xp-co.is-active { color: #2fa36b; border-left-color: #2fa36b; }
        .xp-details { flex: 1; min-width: 0; }
        .xp-detail { display: none; }
        .xp-detail.is-active { display: block; animation: fadeup .3s ease; }
        .xp-detail h4 { font-family: "Poppins", sans-serif; font-size: 17px; color: #2b3560; }
        .xp-detail h4 span { color: #2fa36b; }
        .xp-date { font-size: 13px; color: #9aa3b4; margin: 5px 0 15px; letter-spacing: .02em; }
        .xp-detail ul { list-style: none; display: flex; flex-direction: column; gap: 11px; }
        .xp-detail li {
          position: relative; padding-left: 22px;
          font-size: 14.5px; line-height: 1.6; color: #58627a;
        }
        .xp-detail li::before { content: "▹"; position: absolute; left: 2px; color: #2fa36b; }

        .pdx-lead { font-size: 16px; line-height: 1.75; color: #58627a; max-width: 62ch; }
        .pdx-lead a {
          color: #2fa36b; font-weight: 600; text-decoration: none;
          border-bottom: 1px solid rgba(47,163,107,.4);
        }
        .pdx-lead a:hover { border-bottom-color: #2fa36b; }

        .pdx-chips { display: flex; flex-wrap: wrap; gap: 10px; }
        .pdx-chip {
          background: #eef2f6; color: #3b456a; border-radius: 999px;
          padding: 9px 15px; font-size: 13.5px; font-weight: 700;
        }
        .pdx-chip:not(.pdx-type):nth-child(6n+1) { background: #e6f0d7; color: #4c6a2c; }
        .pdx-chip:not(.pdx-type):nth-child(6n+2) { background: #dcebf8; color: #2f5a9c; }
        .pdx-chip:not(.pdx-type):nth-child(6n+3) { background: #fbe6d0; color: #a25f22; }
        .pdx-chip:not(.pdx-type):nth-child(6n+4) { background: #ece1fa; color: #6a3fa0; }
        .pdx-chip:not(.pdx-type):nth-child(6n+5) { background: #fbe0ea; color: #a83a63; }
        .pdx-chip:not(.pdx-type):nth-child(6n+6) { background: #fdefbf; color: #886711; }

        .pdx-projects { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; counter-reset: dex; }
        .pdx-proj {
          position: relative; display: block; counter-increment: dex;
          text-decoration: none; border-radius: 16px; padding: 15px 18px 16px;
          border: 1px solid rgba(43, 53, 96, .06);
          transition: transform .15s ease, box-shadow .15s ease;
        }
        .pdx-proj::before {
          content: "No. " counter(dex, decimal-leading-zero);
          display: block; margin-bottom: 5px;
          font-size: 11px; font-weight: 800; letter-spacing: .05em; color: rgba(43, 53, 96, .4);
        }
        .pdx-proj:nth-child(3n+1) { background: #e8f1e0; }
        .pdx-proj:nth-child(3n+2) { background: #e2eef7; }
        .pdx-proj:nth-child(3n+3) { background: #f6ecdf; }
        .pdx-proj:hover { transform: translateY(-3px); box-shadow: 0 12px 24px rgba(31, 45, 71, .12); }
        .pdx-proj h4 { font-family: "Poppins", sans-serif; font-size: 15.5px; color: #2b3560; }
        .pdx-proj p { font-size: 13.5px; color: #6c7791; margin-top: 5px; line-height: 1.55; }
        .pdx-proj-arrow { position: absolute; top: 14px; right: 16px; color: #9fb0c0; font-size: 17px; }
        .pdx-proj-thumb {
          width: 100%; aspect-ratio: 16 / 9; margin-bottom: 12px;
          border-radius: 12px; overflow: hidden;
          background: rgba(43, 53, 96, .08);
          border: 1px solid rgba(43, 53, 96, .08);
        }
        .pdx-proj-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }

        .pdx-chip { display: inline-flex; align-items: center; gap: 6px; }
        .pdx-type .pdx-chip-logo { background: #fff; border-radius: 50%; padding: 1px; }

        .pdx-certs { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .pdx-cert {
          display: flex; flex-direction: column; gap: 12px; padding: 14px 16px; border-radius: 16px;
          border: 1px solid rgba(43, 53, 96, .08); background: #f6f8fa;
          text-decoration: none;
          transition: transform .15s ease, box-shadow .15s ease;
        }
        a.pdx-cert:hover { transform: translateY(-2px); box-shadow: 0 10px 22px rgba(31, 45, 71, .12); }
        .pdx-cert-thumb {
          width: 100%; aspect-ratio: 16 / 10;
          border-radius: 12px; background: #fff;
          border: 1px solid rgba(43, 53, 96, .1);
          display: grid; place-items: center; overflow: hidden; padding: 6px;
        }
        .pdx-cert-thumb img {
          max-width: 100%; max-height: 100%; width: auto; height: auto;
          object-fit: contain; display: block;
        }
        .pdx-cert-head { display: flex; align-items: center; gap: 12px; min-width: 0; }
        .pdx-cert-logo {
          width: 40px; height: 40px; flex: 0 0 40px;
          border-radius: 12px; background: #fff;
          border: 1px solid rgba(43, 53, 96, .1);
          display: grid; place-items: center; overflow: hidden; font-size: 20px;
        }
        .pdx-cert-logo img { width: 100%; height: 100%; object-fit: contain; }
        .pdx-cert-body { min-width: 0; }
        .pdx-cert h4 { font-family: "Poppins", sans-serif; font-size: 15px; color: #2b3560; margin: 0; }
        .pdx-cert-meta { font-size: 12.5px; color: #6c7791; margin: 2px 0 0; }
        .pdx-cert-desc { font-size: 13px; line-height: 1.5; color: #58627a; margin: 6px 0 0; }

        .pdx-roadmap { list-style: none; display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 0; }
        .pdx-road-item {
          display: flex; align-items: center; gap: 10px;
          padding: 11px 14px; border-radius: 14px;
          background: #f6f8fa; border: 1px solid rgba(43, 53, 96, .06);
        }
        .pdx-road-task { flex: 1; min-width: 0; font-size: 14px; font-weight: 600; color: #2b3560; }
        .pdx-road-dot { width: 10px; height: 10px; border-radius: 50%; flex: 0 0 10px; }
        .pdx-road-dot--done { background: #2fa36b; }
        .pdx-road-dot--in-progress { background: #e0a800; }
        .pdx-road-dot--planned { background: #b3bccb; }
        .pdx-road-status {
          font-size: 11px; font-weight: 700; text-transform: uppercase;
          letter-spacing: .06em; color: #6c7791; white-space: nowrap;
        }

        .legal {
          position: relative; z-index: 2;
          background: #52822c;
          color: rgba(255, 255, 255, .66);
          text-align: center;
          padding: 12px 20px 15px;
          font-size: 10px; line-height: 1.5;
        }
        .legal p { max-width: 540px; margin: 0 auto; }
        .legal p + p { margin-top: 3px; }
        .legal a { color: rgba(255, 255, 255, .9); }
        .legal-sign { margin-top: 7px; color: rgba(255, 255, 255, .82); }

        @keyframes fadeup { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

        @media (max-width: 820px) {
          .site { grid-template-columns: 1fr; padding: 24px 18px 56px; }
          .side { position: static; min-width: 0; }
          .main { padding: 0; min-width: 0; }
          .pdx-projects { grid-template-columns: 1fr; }
          .pdx-certs { grid-template-columns: 1fr; }
          .xp { flex-direction: column; gap: 16px; align-items: stretch; }
          .xp-tabs {
            flex-direction: row; flex: none; min-width: 0;
            border-left: none; border-bottom: 2px solid #eef1f5;
            overflow-x: auto; scrollbar-width: none;
          }
          .xp-tabs::-webkit-scrollbar { display: none; }
          .xp-co {
            margin-left: 0; margin-bottom: -2px;
            border-left: none; border-bottom: 2px solid transparent;
          }
          .xp-co.is-active { border-left-color: transparent; border-bottom-color: #2fa36b; }
        }

        @media (prefers-reduced-motion: reduce) {
          .cloud, .side-shadow, .side-avatar { animation: none !important; }
          .side-avatar { transform: translateX(-50%) !important; }
        }
      `}</style>
    </>
  );
}