
import React from 'react';
import { Experience } from '../types';

const experiences: Experience[] = [
  {
    role: "Data Analytics Simulation",
    company: "Accenture",
    period: "Nov – Dec 2024",
    type: "Virtual",
    highlights: [
      "Cleaned and modeled over 75,000 rows of raw data for visual insights.",
      "Generated actionable findings supporting 15% efficiency gain in decision-making.",
      "Delivered technical presentations increasing stakeholder engagement by 20%."
    ]
  },
  {
    role: "Advanced Software Engineering",
    company: "Walmart Global Tech",
    period: "Dec 2024",
    type: "Virtual",
    highlights: [
      "Engineered backend solutions optimizing query efficiency by 35%.",
      "Architected systems for high-load real-world retail simulations.",
      "Reduced development latency by 25% through advanced data structure optimization."
    ]
  }
];

export const ExperienceSection: React.FC = () => {
  return (
    <section className="space-y-8">
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">Professional Experience</h2>
      <div className="space-y-12 border-l-2 border-slate-100 ml-4 pl-8 relative">
        {experiences.map((exp, idx) => (
          <div key={idx} className="relative">
            <div className="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-indigo-500"></div>
            <div className="space-y-3">
              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1">
                <h3 className="text-lg font-bold text-slate-900 leading-tight">
                  {exp.role} <span className="text-indigo-600 font-medium">@ {exp.company}</span>
                </h3>
                <span className="text-sm text-slate-400 font-mono font-bold whitespace-nowrap">{exp.period}</span>
              </div>
              <ul className="space-y-3 text-slate-600 text-sm leading-relaxed">
                {exp.highlights.map((h, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-indigo-300 font-bold">→</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
