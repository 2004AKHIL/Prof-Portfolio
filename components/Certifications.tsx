
import React from 'react';
import { Certification } from '../types';

const certs: Certification[] = [
  {
    name: "Oracle Cloud Infrastructure 2024 Generative AI Professional",
    issuer: "Oracle",
    date: "Jul 2024"
  },
  {
    name: "Deep Learning for Developers",
    issuer: "Infosys SpringBoard",
    date: "Dec 2024"
  },
  {
    name: "Predictive Analytics using IBM SPSS Modeler",
    issuer: "IBM",
    date: "Nov 2023"
  }
];

export const Certifications: React.FC = () => {
  return (
    <section className="space-y-8">
      <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Certifications</h2>
      <div className="space-y-4">
        {certs.map((cert, idx) => (
          <div key={idx} className="flex justify-between items-center text-sm">
            <p className="text-slate-800 font-medium">
              {cert.name} <span className="text-slate-400 font-normal ml-1">— {cert.issuer}</span>
            </p>
            <span className="text-slate-500 whitespace-nowrap ml-4">{cert.date}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
