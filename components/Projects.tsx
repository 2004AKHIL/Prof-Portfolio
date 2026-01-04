
import React from 'react';
import { Project } from '../types';

const projectData: Project[] = [
  {
    title: "Healthcare SMOTE Variant Analysis",
    tech: ["Python", "CatBoost", "XGBoost", "SMOTE"],
    problem: "Developing reliable diagnostic models for heart failure datasets with extreme minority class scarcity.",
    approach: "Orchestrated an evaluation pipeline across 14 SMOTE variants and 10 classifiers to optimize recall.",
    impact: "Achieved 0.88 F1 and 0.93 ROC-AUC with CatBoost + SMOTE; research accepted for conference publication."
  },
  {
    title: "Real-time Object Detection Pipeline",
    tech: ["YOLOv8", "Computer Vision", "NMS", "Python"],
    problem: "Requirement for a low-latency inference framework with confidence-based filtering and visualization.",
    approach: "Engineered an end-to-end YOLOv8 pipeline integrating Non-Maximum Suppression for precise detection.",
    impact: "Established a scalable vision framework achieving high-precision visual inference on real-time data streams."
  },
  {
    title: "Intelligent SMS Spam Filter",
    tech: ["NLP", "NLTK", "TF-IDF", "Naive Bayes"],
    problem: "High false-positive rates in automated text classification for communication platforms.",
    approach: "Developed a supervised NLP model utilizing TF-IDF vectorization and Naive Bayes optimization.",
    impact: "Delivered 96% classification accuracy and 50% faster data preprocessing cycles."
  }
];

export const Projects: React.FC = () => {
  return (
    <section className="space-y-8">
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">Key Projects</h2>
      <div className="grid grid-cols-1 gap-10">
        {projectData.map((project, idx) => (
          <div key={idx} className="group relative bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500 rounded-l-2xl"></div>
            
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
              <h3 className="text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {project.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-1 rounded tracking-tighter uppercase">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Problem</span>
                  <p className="text-slate-600 leading-relaxed">{project.problem}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Approach</span>
                  <p className="text-slate-600 leading-relaxed">{project.approach}</p>
                </div>
              </div>
              
              <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Business Impact</span>
                  <div className="h-px flex-1 bg-indigo-200"></div>
                </div>
                <p className="text-indigo-900 font-bold leading-relaxed tracking-tight">
                  {project.impact}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
