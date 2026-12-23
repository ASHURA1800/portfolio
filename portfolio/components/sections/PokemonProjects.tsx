'use client';

import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import type { Project } from '@/types';

interface PokemonProjectsProps {
  projects: Project[];
}

export function PokemonProjects({ projects }: PokemonProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <motion.section
      className="pokemon-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="pokemon-section-title">
        My Battle Cards (Projects)
      </h2>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '1.5rem' 
      }}>
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className="pokemon-project-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
          >
            <h3 className="pokemon-project-title">
              {project.title}
            </h3>

            <p className="pokemon-project-description">
              {project.description || project.subtitle}
            </p>

            {project.tech_stack && project.tech_stack.length > 0 && (
              <div className="pokemon-project-tech">
                {project.tech_stack.slice(0, 5).map((tech) => (
                  <span key={tech} className="pokemon-tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <div style={{ 
              display: 'flex', 
              gap: '0.75rem', 
              marginTop: '1.5rem',
              flexWrap: 'wrap'
            }}>
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'rgba(255,255,255,0.2)',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderRadius: '8px',
                    padding: '0.5rem 1rem',
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    transition: 'all 0.3s ease'
                  }}
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              )}

              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'rgba(255,255,255,0.2)',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderRadius: '8px',
                    padding: '0.5rem 1rem',
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    transition: 'all 0.3s ease'
                  }}
                >
                  Source
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
