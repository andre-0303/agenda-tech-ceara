import React from "react";

const PythonLogo = () => (
  <svg viewBox="0 0 128 128" width="32" height="32" className="shrink-0">
    <path fill="#3776AB" d="M63.7 3.5c-29.4 0-27.6 12.8-27.6 12.8l.1 13.2h28.1v4H25.8S3.5 31.1 3.5 60.7c0 29.6 19.5 28.5 19.5 28.5h11.6v-16.4s-.6-19.5 19.5-19.5h33.6s18.8.3 18.8-18.4V16.3S108.3 3.5 63.7 3.5zm-15.1 8.8c2.6 0 4.7 2.1 4.7 4.7s-2.1 4.7-4.7 4.7-4.7-2.1-4.7-4.7 2.1-4.7 4.7-4.7z" />
    <path fill="#FFD43B" d="M64.3 124.5c29.4 0 27.6-12.8 27.6-12.8l-.1-13.2H63.7v-4h38.5s22.3 2.4 22.3-27.2c0-29.6-19.5-28.5-19.5-28.5H93.4v16.4s.6 19.5-19.5 19.5H40.3s-18.8-.3-18.8 18.4v18.1s-1.8 12.8 42.8 12.8zm15.1-8.8c-2.6 0-4.7-2.1-4.7-4.7s2.1-4.7 4.7-4.7 4.7 2.1 4.7 4.7-2.1 4.7-4.7 4.7z" />
  </svg>
);

const ReactLogo = () => (
  <svg viewBox="-11.5 -10.23174 23 20.46348" width="32" height="32" className="shrink-0">
    <circle cx="0" cy="0" r="2.05" fill="#61dafb"/>
    <g stroke="#61dafb" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2"/>
      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
    </g>
  </svg>
);

const GDGLogo = () => (
  <svg viewBox="0 0 48 48" width="32" height="32" className="shrink-0">
    <path fill="#EA4335" d="M8 12l16 12L8 36z" />
    <path fill="#4285F4" d="M40 12L24 24l16 12z" />
    <path fill="#0F9D58" d="M8 12l16-12 16 12z" fillOpacity="0.8" />
    <path fill="#FBBC04" d="M8 36l16 12 16-12z" />
  </svg>
);

const AILogo = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" className="shrink-0" stroke="currentColor" fill="none" strokeWidth="1.5">
    <rect x="3" y="3" width="18" height="18" rx="6" className="stroke-indigo-500 fill-indigo-500/10" />
    <text x="12" y="15" textAnchor="middle" fill="#818cf8" fontSize="10" fontWeight="bold" stroke="none">AI</text>
  </svg>
);

const DevOpsLogo = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" className="shrink-0" stroke="#f97316" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 12c-2-2.5-4-4-6.5-4A4.5 4.5 0 0 0 1 12.5 4.5 4.5 0 0 0 5.5 17c2.5 0 4.5-1.5 6.5-4zm0 0c2 2.5 4 4 6.5 4a4.5 4.5 0 0 0 4.5-4.5A4.5 4.5 0 0 0 18.5 7c-2.5 0-4.5 1.5-6.5 4z" />
  </svg>
);

const WTMLogo = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" className="shrink-0" stroke="#2dd4bf" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="4" className="stroke-teal-500 fill-teal-500/10" />
    <path d="M7 8l5 8 5-8" className="stroke-teal-400" />
  </svg>
);

const communitiesData = [
  { name: "Python Ceará", logo: <PythonLogo /> },
  { name: "React Ceará", logo: <ReactLogo /> },
  { name: "GDG Fortaleza", logo: <GDGLogo /> },
  { name: "AI Tech Ceará", logo: <AILogo /> },
  { name: "DevOps Ceará", logo: <DevOpsLogo /> },
  { name: "Women TechMakers Ceará", logo: <WTMLogo /> },
];

export const Communities: React.FC = () => {
  return (
    <section id="comunidades" className="my-10 animate-fade-in">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
        Comunidades Ativas
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {communitiesData.map((community, index) => (
          <div
            key={index}
            className="bg-white/80 dark:bg-mockup-surface/80 border border-slate-200 dark:border-mockup-border/80 rounded-2xl p-4 flex items-center gap-3.5 hover:border-slate-300 dark:hover:border-slate-700/80 transition-all duration-200 shadow-xs cursor-pointer group"
          >
            {community.logo}
            <span className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-mockup-orange transition-colors">
              {community.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
