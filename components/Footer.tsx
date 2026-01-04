
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="pt-20 pb-12 border-t border-slate-200">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-2 text-center md:text-left">
          <p className="text-slate-900 font-bold">Looking for a fresh perspective in AI?</p>
          <p className="text-slate-500 text-sm">Open to relocation and immediate start.</p>
        </div>
        <div className="flex items-center gap-6">
          <a 
            href="mailto:akhilkore7@gmail.com" 
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all hover:-translate-y-0.5"
          >
            Email Me
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-slate-500 hover:text-indigo-600 font-bold text-sm transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-slate-50 text-center">
        <p className="text-slate-400 text-[10px] uppercase tracking-[0.3em] font-bold">
          © {new Date().getFullYear()} AKHIL KORE • ENGINEERED FOR IMPACT
        </p>
      </div>
    </footer>
  );
};
