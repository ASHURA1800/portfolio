'use client';

import { useState } from 'react';

interface Experience {
  id: string;
  company: string;
  role: string;
  start_date: string;
  end_date: string | null;
  description: string;
}

export default function ExperienceTabs({ experience }: { experience: Experience[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slicedExperience = experience.slice(0, 4);

  return (
    <section className="sec reveal" id="xp">
      <h2 className="sec-title">Experience</h2>
      <div className="xp-tabs">
        {slicedExperience.map((exp, index) => (
          <button 
            key={exp.id} 
            className={`xp-co ${index === activeIndex ? 'is-active' : ''}`}
            onClick={() => setActiveIndex(index)}
          >
            {exp.company}
          </button>
        ))}
      </div>
      <div className="xp-details">
        {slicedExperience.map((exp, index) => (
          <div key={exp.id} className={`xp-detail ${index === activeIndex ? 'is-active' : ''}`}>
            <h4>{exp.role} <span>@ {exp.company}</span></h4>
            <p className="xp-date">
              {new Date(exp.start_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} – 
              {exp.end_date ? new Date(exp.end_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present'}
            </p>
            <ul>
              {exp.description.split('\n').filter(Boolean).map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}