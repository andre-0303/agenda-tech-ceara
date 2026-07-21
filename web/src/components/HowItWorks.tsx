import React from "react";
import { CheckCircle2, GitPullRequest, Rocket } from "lucide-react";

const GithubIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const steps = [
  {
    icon: GithubIcon,
    title: "Abra uma Issue",
    desc: "Abra uma Issue - GitHub issue contribuindo.",
  },
  {
    icon: CheckCircle2,
    title: "Auto-validação",
    desc: "Auto validação com schema Zod e regras.",
  },
  {
    icon: GitPullRequest,
    title: "Pull Request",
    desc: "O bot gera automaticamente o Pull Request.",
  },
  {
    icon: Rocket,
    title: "Live no Portal!",
    desc: "Após o merge, tudo fica visível no portal!",
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="contribuidor" className="my-12 py-10 border-t-2 border-dashed border-mockup-border/50 animate-fade-in">
      <p className="font-mono text-xs tracking-[0.2em] uppercase text-mockup-teal font-semibold text-center mb-2">
        Passo a passo
      </p>
      <h2 className="font-display text-3xl mb-12 font-medium text-center text-stone-900 dark:text-white">
        Como funciona a <span className="italic text-mockup-orange">contribuição</span>?
      </h2>

      <div className="flex flex-col md:flex-row items-stretch justify-between gap-10 md:gap-4 max-w-5xl mx-auto">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className="relative flex flex-col items-center text-center flex-1">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-7 left-1/2 w-full h-0.5 border-t-2 border-dashed border-mockup-border/60" />
              )}
              <div className="relative z-10 w-14 h-14 rounded-full bg-mockup-paper dark:bg-[#1a1d28] border-2 border-mockup-border flex items-center justify-center text-mockup-orange shadow-stamp-sm">
                <Icon size={22} />
              </div>
              <span className="font-mono text-[11px] font-bold text-mockup-teal mt-3">
                {String(index + 1).padStart(2, "0")}/{String(steps.length).padStart(2, "0")}
              </span>
              <h3 className="font-display text-lg font-medium text-stone-900 dark:text-white mt-1">
                {step.title}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-[180px] leading-relaxed">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
