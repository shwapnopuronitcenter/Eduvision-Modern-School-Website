
import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, centered = true }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 relative inline-block">
        {title}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-blue-600 rounded-full"></div>
      </h2>
      {subtitle && <p className="text-slate-600 mt-6 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
};
