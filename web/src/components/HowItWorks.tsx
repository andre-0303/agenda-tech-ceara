import React from "react";
import { Plus, Wifi, Laptop, HelpCircle, FileText, Bot, CheckCircle } from "lucide-react";

export const HowItWorks: React.FC = () => {
  return (
    <section id="contribuidor" className="how-it-works-section fade-in" style={{ animationDelay: "0.3s" }}>
      <h2 className="section-title">Como funciona a contribuição?</h2>
      
      <div className="stepper-container">
        <div className="step-card">
          <div className="step-number">1</div>
          <FileText size={32} style={{ color: "var(--accent-primary)", margin: "0.5rem 0" }} />
          <h3 className="step-title">Abra uma Issue</h3>
          <p className="step-desc">
            Escolha o template correto de acordo com a modalidade do seu evento (Presencial, Online ou Híbrido) no GitHub.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">2</div>
          <HelpCircle size={32} style={{ color: "var(--accent-secondary)", margin: "0.5rem 0" }} />
          <h3 className="step-title">Preencha os Dados</h3>
          <p className="step-desc">
            Forneça as informações obrigatórias como nome, URL de inscrição, data, cidade e comunidade organizadora.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">3</div>
          <Bot size={32} style={{ color: "var(--accent-blue)", margin: "0.5rem 0" }} />
          <h3 className="step-title">Automação de PR</h3>
          <p className="step-desc">
            Nossos robôs validam os dados automaticamente usando Zod, inserem no banco JSON e criam um Pull Request.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">4</div>
          <CheckCircle size={32} style={{ color: "var(--accent-primary)", margin: "0.5rem 0" }} />
          <h3 className="step-title">Evento no Ar!</h3>
          <p className="step-desc">
            Após a rápida aprovação dos mantenedores, o Pull Request é mesclado e o site/README são atualizados sozinhos.
          </p>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: "1rem" }}>
        <h4 style={{ marginBottom: "1rem", color: "var(--text-secondary)" }}>
          Selecione a modalidade para cadastrar seu evento agora:
        </h4>
        <div className="stepper-ctas">
          <a
            href="https://github.com/andre-0303/agenda-tech-ceara/issues/new?template=01-criar-evento-presencial.yml"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ fontSize: "0.9rem" }}
          >
            <Plus size={16} />
            Evento Presencial
          </a>
          <a
            href="https://github.com/andre-0303/agenda-tech-ceara/issues/new?template=02-criar-evento-hibrido.yml"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ fontSize: "0.9rem" }}
          >
            <Laptop size={16} />
            Evento Híbrido
          </a>
          <a
            href="https://github.com/andre-0303/agenda-tech-ceara/issues/new?template=03-criar-evento-online.yml"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ fontSize: "0.9rem" }}
          >
            <Wifi size={16} />
            Evento Online
          </a>
        </div>
      </div>
    </section>
  );
};
