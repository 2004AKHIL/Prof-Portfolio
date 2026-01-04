
import React from 'react';

export const Skills: React.FC = () => {
  const skillGroups = [
    {
      category: "Programming",
      color: "bg-blue-50 text-blue-700 border-blue-100",
      items: ["Python", "Java", "C/C++"]
    },
    {
      category: "ML & AI",
      color: "bg-emerald-50 text-emerald-700 border-emerald-100",
      items: ["YOLOv8", "Computer Vision", "NLP", "Scikit-Learn", "CatBoost", "XGBoost"]
    },
    {
      category: "Computer Science Core",
      color: "bg-violet-50 text-violet-700 border-violet-100",
      items: ["DSA", "Operating Systems", "DBMS", "OOP", "Software Engineering"]
    },
    {
      category: "Tools & Analytics",
      color: "bg-amber-50 text-amber-700 border-amber-100",
      items: ["Data Modeling", "Predictive Analytics", "Technical Presentation"]
    }
  ];

  return (
    <section className="space-y-6">
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">Technical Arsenal</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {skillGroups.map((group, idx) => (
          <div key={idx} className="space-y-3">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill, i) => (
                <span 
                  key={i} 
                  className={`px-3 py-1 rounded-md text-xs font-bold border ${group.color} transition-all hover:scale-105 shadow-sm`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
