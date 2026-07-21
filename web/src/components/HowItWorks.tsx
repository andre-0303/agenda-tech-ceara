import React from "react";
import { Plus, Wifi, Laptop, HelpCircle, FileText, Bot, CheckCircle } from "lucide-react";

export const HowItWorks: React.FC = () => {
  return (
    <section id="contribuidor" className="flex flex-col gap-8 animate-fade-in [animation-delay:0.3s]">
      <h2 className="text-3xl md:text-4xl font-bold text-center my-5 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 dark:from-white dark:via-slate-200 dark:to-slate-400 bg-clip-text text-transparent">
        Como funciona a contribuição?
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-3 items-center text-center shadow-sm hover:shadow-md hover:border-ceara-orange/50 transition-all duration-200">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-ceara-orange to-ceara-amber text-white font-extrabold text-lg flex items-center justify-center shadow-glow">
            1
          </div>
          <FileText size={32} className="text-ceara-orange my-1" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Abra uma Issue</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Escolha o template correto de acordo com a modalidade do seu evento (Presencial, Online ou Híbrido) no GitHub.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-3 items-center text-center shadow-sm hover:shadow-md hover:border-ceara-orange/50 transition-all duration-200">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-ceara-orange to-ceara-amber text-white font-extrabold text-lg flex items-center justify-center shadow-glow">
            2
          </div>
          <HelpCircle size={32} className="text-ceara-amber my-1" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Preencha os Dados</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Forneça as informações obrigatórias como nome, URL de inscrição, data, cidade e comunidade organizadora.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-3 items-center text-center shadow-sm hover:shadow-md hover:border-ceara-orange/50 transition-all duration-200">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-ceara-orange to-ceara-amber text-white font-extrabold text-lg flex items-center justify-center shadow-glow">
            3
          </div>
          <Bot size={32} className="text-ceara-blue my-1" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Automação de PR</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Nossos robôs validam os dados automaticamente usando Zod, inserem no banco JSON e criam um Pull Request.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-3 items-center text-center shadow-sm hover:shadow-md hover:border-ceara-orange/50 transition-all duration-200">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-ceara-orange to-ceara-amber text-white font-extrabold text-lg flex items-center justify-center shadow-glow">
            4
          </div>
          <CheckCircle size={32} className="text-ceara-orange my-1" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Evento no Ar!</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Após a rápida aprovação dos mantenedores, o Pull Request é mesclado e o site/README são atualizados sozinhos.
          </p>
        </div>
      </div>

      <div className="text-center mt-2">
        <h4 className="text-sm font-semibold mb-4 text-slate-600 dark:text-slate-400">
          Selecione a modalidade para cadastrar seu evento agora:
        </h4>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="https://github.com/andre-0303/agenda-tech-ceara/issues/new?template=01-criar-evento-presencial.yml"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-gradient-to-r from-ceara-orange to-ceara-amber text-white shadow-glow hover:shadow-glow-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <Plus size={16} />
            Evento Presencial
          </a>
          <a
            href="https://github.com/andre-0303/agenda-tech-ceara/issues/new?template=02-criar-evento-hibrido.yml"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <Laptop size={16} />
            Evento Híbrido
          </a>
          <a
            href="https://github.com/andre-0303/agenda-tech-ceara/issues/new?template=03-criar-evento-online.yml"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <Wifi size={16} />
            Evento Online
          </a>
        </div>
      </div>
    </section>
  );
};
