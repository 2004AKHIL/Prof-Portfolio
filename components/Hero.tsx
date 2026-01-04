
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <header className="space-y-6 pt-8">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
        </span>

      </div>
      <div className="space-y-2">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600">
            Akhil Kore
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 font-medium max-w-xl leading-relaxed">
          Software Engineer specializing in <span className="text-indigo-600">AI & Machine Learning</span>
        </p>
      </div>
      <div className="flex flex-wrap gap-5 text-sm font-semibold pt-2">
        <a href="mailto:akhilkore7@gmail.com" className="flex items-center gap-2 text-slate-700 hover:text-indigo-600 transition-colors">
          <span className="p-2 rounded-lg bg-white shadow-sm border border-slate-100">📧</span>
          akhilkore7@gmail.com
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-700 hover:text-indigo-600 transition-colors">
          <span className="p-2 rounded-lg bg-white shadow-sm border border-slate-100">🔗</span>
          LinkedIn
        </a>
        <div className="flex items-center gap-2 text-slate-500 font-normal">
          <span className="p-2 rounded-lg bg-white shadow-sm border border-slate-100">📱</span>
          +91-6302646637
        </div>
      </div>
    </header>
  );
};
