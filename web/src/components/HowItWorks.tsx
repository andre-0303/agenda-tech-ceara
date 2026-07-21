import React from "react";
import { ArrowRight, CheckCircle2, GitPullRequest, Rocket } from "lucide-react";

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
    color="oklch(75% 0.183 55.934"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const HowItWorks: React.FC = () => {
  return (
    <section id="contribuidor" className="my-12 py-8 border-t border-slate-200 dark:border-mockup-border/60 animate-fade-in">
      <h2 className="text-3xl mb-15 font-bold text-center text-slate-900 dark:text-white">
        Como funciona a contribuição?
      </h2>

      <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 max-w-5xl mx-auto">
        {/* Step 1 */}
        <div className="flex flex-col items-center text-center flex-1">
          <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-[#1a1d28] border border-orange-400 flex items-center justify-center text-slate-800 dark:text-slate-200 shadow-xs">
            <GithubIcon size={24} />
          </div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-3">
            (1) Abra uma Issue
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-[180px] leading-relaxed">
            Abra uma Issue - GitHub issue contribuindo.
          </p>
        </div>

        <ArrowRight size={20} className="text-orange-400 hidden md:block shrink-0" />

        {/* Step 2 */}
        <div className="flex flex-col items-center text-center flex-1">
          <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-[#1a1d28] border border-orange-400 flex items-center justify-center text-slate-800 dark:text-slate-200 shadow-xs">
            <CheckCircle2 size={24} className="text-orange-400"/>
          </div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-3">
            (2) Auto-validação
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-[180px] leading-relaxed">
            Auto validação com schema Zod e regras.
          </p>
        </div>

        <ArrowRight size={20} className="text-orange-400 hidden md:block shrink-0" />

        {/* Step 3 */}
        <div className="flex flex-col items-center text-center flex-1">
          <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-[#1a1d28] border border-orange-400 flex items-center justify-center text-slate-800 dark:text-slate-200 shadow-xs">
            <GitPullRequest size={24} className="text-orange-400" />
          </div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-3">
            (3) Pull Request
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-[180px] leading-relaxed">
            O bot gera automaticamente o Pull Request.
          </p>
        </div>

        <ArrowRight size={20} className="text-orange-400 hidden md:block shrink-0" />

        {/* Step 4 */}
        <div className="flex flex-col items-center text-center flex-1">
          <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-[#1a1d28] border border-orange-400 flex items-center justify-center text-slate-800 dark:text-slate-200 shadow-xs">
            <Rocket size={24} className="text-orange-400" />
          </div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-3">
            (4) Live no Portal!
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-[180px] leading-relaxed">
            Após o merge, tudo fica visível no portal!
          </p>
        </div>
      </div>
    </section>
  );
};
