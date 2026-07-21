import React from "react";
import codaLogo from "../assets/coda.png";
import frontendLogo from "../assets/frontend-ce.png";
import jsLogo from "../assets/js-ce.png";
import phpLogo from "../assets/phpcom.png";
import pythonLogo from "../assets/python-ce.png";

const GDGLogo = () => (
  <svg viewBox="0 0 48 48" width="32" height="32" className="shrink-0">
    <path fill="#EA4335" d="M8 12l16 12L8 36z" />
    <path fill="#4285F4" d="M40 12L24 24l16 12z" />
    <path fill="#0F9D58" d="M8 12l16-12 16 12z" fillOpacity="0.8" />
    <path fill="#FBBC04" d="M8 36l16 12 16-12z" />
  </svg>
);

const communitiesData = [
  {
    name: "Pug-CE",
    logo: <img src={pythonLogo} alt="Pug-CE" width="32" height="32" className="shrink-0 rounded-md object-contain" />,
  },
  { name: "GDG Fortaleza", logo: <GDGLogo /> },
  {
    name: "CODA.CE",
    logo: <img src={codaLogo} alt="CODA.CE" width="32" height="32" className="shrink-0 rounded-md object-contain" />,
  },
  {
    name: "FrontEnd CE",
    logo: (
      <div className="shrink-0 w-8 h-8 rounded-md bg-stone-900 flex items-center justify-center p-1">
        <img src={frontendLogo} alt="FrontEnd CE" className="w-full h-full object-contain" />
      </div>
    ),
  },
  {
    name: "JavaScript Ceará",
    logo: <img src={jsLogo} alt="JavaScript Ceará" width="32" height="32" className="shrink-0 rounded-md object-contain" />,
  },
  {
    name: "PHP Com Rapadura",
    logo: <img src={phpLogo} alt="PHP Com Rapadura" width="32" height="32" className="shrink-0 rounded-md object-contain" />,
  },
];

export const Communities: React.FC = () => {
  return (
    <section id="comunidades" className="my-10 animate-fade-in">
      <p className="font-mono text-xs tracking-[0.2em] uppercase text-mockup-teal font-semibold mb-2">
        Rede local
      </p>
      <h2 className="font-display text-2xl font-medium text-stone-900 dark:text-white mb-6">
        Comunidades Ativas
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {communitiesData.map((community, index) => (
          <div
            key={index}
            className="bg-mockup-paper/80 dark:bg-mockup-surface/80 border-2 border-stone-200 dark:border-mockup-border/80 rounded-lg p-4 flex items-center gap-3.5 hover:border-mockup-teal dark:hover:border-mockup-teal transition-all duration-200 cursor-pointer group"
          >
            {community.logo}
            <span className="font-semibold text-sm text-stone-900 dark:text-white group-hover:text-mockup-teal transition-colors">
              {community.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
