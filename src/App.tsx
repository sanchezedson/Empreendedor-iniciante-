import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Curriculum from "./components/Curriculum";
import Quiz from "./components/Quiz";
import Testimonials from "./components/Testimonials";
import RegistrationForm from "./components/RegistrationForm";
import FAQ from "./components/FAQ";
import LeadsDashboard from "./components/LeadsDashboard";
import { Lead } from "./types";
import { 
  Rocket, 
  MapPin, 
  Mail, 
  MessageSquare, 
  ShieldCheck, 
  Award, 
  Heart, 
  ExternalLink,
  Users
} from "lucide-react";

export default function App() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [quizProfile, setQuizProfile] = useState<string>("");

  // Sync leads from localStorage on load
  const loadLeads = () => {
    const existingStr = localStorage.getItem("iniciar_leads");
    if (existingStr) {
      try {
        setLeads(JSON.parse(existingStr));
      } catch (e) {
        setLeads([]);
      }
    } else {
      setLeads([]);
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const handleLeadAdded = () => {
    loadLeads();
  };

  const handleStartQuiz = () => {
    const target = document.querySelector("#quiz");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleGoToSignup = () => {
    const target = document.querySelector("#inscricao");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="full-app" className="min-h-screen bg-[#FAF9F6] flex flex-col text-[#141414] antialiased overflow-x-hidden selection:bg-amber-100 selection:text-amber-900">
      
      {/* 1. Header Navigation */}
      <Header 
        onOpenLeads={() => setDashboardOpen(true)} 
        leadsCount={leads.length} 
      />

      {/* 2. Main Hero Banner */}
      <Hero 
        onStartQuiz={handleStartQuiz} 
        onGoToSignup={handleGoToSignup} 
      />

      {/* 3. Value-focused comparison panel */}
      <About />

      {/* 4. Complete Syllabus Schedule */}
      <Curriculum />

      {/* 5. Entrepreneurial Profile Personality Quiz */}
      <Quiz onQuizComplete={(profile) => setQuizProfile(profile)} />

      {/* 6. Success Metrics Social Proof */}
      <Testimonials />

      {/* 7. Leads Registration Form */}
      <RegistrationForm 
        quizProfile={quizProfile} 
        onLeadAdded={handleLeadAdded} 
      />

      {/* 8. Detailed FAQ List */}
      <FAQ />

      {/* 9. CRITICAL: Hidden LocalStorage Leads Dashboard Simulator */}
      <LeadsDashboard
        isOpen={dashboardOpen}
        onClose={() => setDashboardOpen(false)}
        leads={leads}
        onRefreshLeads={loadLeads}
      />

      {/* 10. Footer Block */}
      <footer id="footer" className="bg-[#141414] text-neutral-400 py-16 border-t border-white/5 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
            
            {/* Logo and brief company summary */}
            <div className="md:col-span-5 space-y-4">
              <a href="#" className="flex items-center gap-2 text-white">
                <span className="font-mono text-amber-500 font-bold shrink-0">[ &Delta; ]</span>
                <span className="font-serif italic font-bold tracking-tight text-lg">
                  INICIAR<span className="text-amber-500 font-sans font-normal">.hub</span>
                </span>
              </a>
              <p className="text-xs text-neutral-400 leading-relaxed font-light max-w-sm">
                Aceleradora educacional voltada a simplificar e democratizar a criação de novos negócios digitais e locais de forma financeiramente saudável e validadora.
              </p>
              <div className="pt-2 flex flex-col gap-1.5 text-xs">
                <span className="flex items-center gap-2">
                  <span className="text-amber-500 font-mono text-[10px] shrink-0">[loc]</span>
                  <span>São Paulo, SP • Brasil / Operação Remota</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-amber-500 font-mono text-[10px] shrink-0">[mail]</span>
                  <span>suporte@iniciarhub.com.br</span>
                </span>
              </div>
            </div>

            {/* Quick links */}
            <div className="md:col-span-3 text-left">
              <h4 className="font-serif font-bold text-white text-xs uppercase tracking-wider mb-4 border-b border-white/10 pb-1">Navegação</h4>
              <ul className="space-y-2.5 text-xs text-neutral-400 font-sans font-light">
                <li>
                  <a href="#sobre" className="hover:text-white transition-colors">O Curso</a>
                </li>
                <li>
                  <a href="#programa" className="hover:text-white transition-colors">Programa de Estudos</a>
                </li>
                <li>
                  <a href="#quiz" className="hover:text-white transition-colors">Autoavaliação de Perfil</a>
                </li>
                <li>
                  <a href="#depoimentos" className="hover:text-white transition-colors">Depoimentos Alunos</a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">Perguntas Comuns</a>
                </li>
              </ul>
            </div>

            {/* Simulated legal details */}
            <div className="md:col-span-4 text-left space-y-3.5">
              <h4 className="font-serif font-bold text-white text-xs uppercase tracking-wider border-b border-white/10 pb-1">Compromisso & Garantia</h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                O cancelamento é garantido por nossa cláusula de blindagem contratual de 15 dias. Qualquer insatisfação resulta na devolução imediata do valor.
              </p>
              
              {/* External administrative shortcut */}
              <button
                onClick={() => setDashboardOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-2 border border-white/10 text-neutral-200 hover:text-white bg-white/5 hover:bg-white/10 text-[10px] uppercase tracking-wider font-bold font-mono transition-colors cursor-pointer"
              >
                <span>Painel CRM [ {leads.length} leads ]</span>
              </button>
            </div>

          </div>

          {/* Legal fineprint and credits */}
          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-neutral-500">
            <div className="space-y-1 sm:text-left text-center">
              <p>© 2026 INICIAR.hub Treinamentos Ltda. CNPJ: 45.895.201/0001-92. Todos os direitos reservados.</p>
              <p className="font-light">Este site serve como demonstração de Landing Page de alta conversão. Dados coletados permanecem armazenados localmente.</p>
            </div>
            
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-1 text-[9px] uppercase font-mono tracking-widest text-[#FAF9F6]/40 border border-white/10 px-2 py-0.5">
                <span>Conexão Segura SSL</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1 text-neutral-400 font-mono text-[10px]">
                <span>MÉTODO VALIDADO [✓]</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
