
import React from 'react';
import { Education } from '../types';

const eduData: Education[] = [
  {
    degree: "B.E. in CSE (AI & Machine Learning)",
    institution: "Chandigarh University, Mohali",
    period: "2022 – 2026",
    grade: "7.62 CGPA"
  },
  {
    degree: "Intermediate Education (Class XII)",
    institution: "Nava Vignana Bharathi Junior College",
    period: "2020 – 2022",
    grade: "94.9%"
  }
];

export const EducationSection: React.FC = () => {
  return (
    <section className="space-y-8">
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">Education</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {eduData.map((edu, idx) => (
          <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm space-y-3">
            <div className="space-y-1">
              <h3 className="font-bold text-slate-900 leading-tight">{edu.degree}</h3>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">{edu.institution}</p>
            </div>
            <div className="flex justify-between items-end pt-2 border-t border-slate-50">
              <span className="text-xs text-slate-400 font-mono">{edu.period}</span>
              <span className="text-sm font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{edu.grade}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
