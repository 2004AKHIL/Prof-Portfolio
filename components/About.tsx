
import React from 'react';

export const About: React.FC = () => {
  return (
    <section className="space-y-4 relative">
      <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-transparent rounded-full hidden md:block"></div>
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">About</h2>
      <p className="text-lg leading-relaxed text-slate-700 font-medium">
        I am a Computer Science (AI & ML) undergraduate with hands-on experience building end-to-end machine learning pipelines. My work focuses on
         handling imbalanced healthcare datasets, NLP-based text classification, and object detection systems. I have conducted comparative research 
         on SMOTE variants, achieving strong minority-class performance and contributing to a conference-accepted publication. from real-time object 
         detection to predictive diagnostic models.
      </p>
    </section>
  );
};
