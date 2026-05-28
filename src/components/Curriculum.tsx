import React, { useState } from "react";
import { CURRICULUM_MODULES } from "../data";
import { CheckCircle2, ChevronRight, ChevronDown, Calendar, ArrowUpRight, BookOpen } from "lucide-react";

export default function Curriculum() {
  const [activeModule, setActiveModule] = useState<number | null>(1);

  const toggleModule = (id: number) => {
    setActiveModule(activeModule === id ? null : id);
  };

  return (
    <section id="programa" className="py-24 md:py-32 bg-[#FAF9F6] border-b border-[#141414]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Module Header */}
        <div className="text-left mb-16 md:mb-24">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-amber-900 border-b border-amber-900/10 pb-1">Cronograma de Aceleração</span>
          <h2 className="font-serif font-light text-3xl sm:text-4xl text-[#141414] mt-5 tracking-tight leading-tight">
            6 Semanas de Conteúdo <span className="italic font-normal">Direto ao Ponto</span>
          </h2>
          <p className="mt-4 text-[#141414]/75 font-sans text-sm sm:text-base max-w-xl font-light">
            Uma trilha lógica desenhada em formato de blocos práticos, onde cada módulo termina com uma etapa real do seu negócio pronta.
          </p>
        </div>

        {/* Dynamic Timeline Accordion */}
        <div className="space-y-4">
          {CURRICULUM_MODULES.map((item, index) => {
            const isOpen = activeModule === item.id;
            
            return (
              <div
                key={item.id}
                className={`group border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-[#141414] text-[#FAF9F6] border-[#141414] shadow-sm"
                    : "bg-white text-[#141414] border-[#141414]/15 hover:border-[#141414]/40"
                }`}
              >
                {/* Accordion Trigger */}
                <button
                  onClick={() => toggleModule(item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    {/* Time indicator badge */}
                    <span
                      className={`px-3 py-1 text-[10px] font-mono font-bold tracking-wider shrink-0 ${
                        isOpen
                          ? "border border-white/20 text-white bg-white/10"
                          : "border border-[#141414]/15 text-[#141414]"
                      }`}
                    >
                      {item.duration}
                    </span>
                    <h3 className="font-serif text-base sm:text-lg tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline text-[9px] uppercase font-bold tracking-widest opacity-60">
                      {isOpen ? "Fechar" : "Expandi"}
                    </span>
                    {isOpen ? (
                      <ChevronDown className="h-4 w-4 text-white" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-[#141414]/40 group-hover:text-black" />
                    )}
                  </div>
                </button>

                {/* Smooth expansion container */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-white/10 space-y-5 animate-fade-in">
                    
                    {/* Brief introduction */}
                    <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-light">
                      {item.description}
                    </p>

                    {/* Sub topics and key lessons */}
                    <div className="space-y-2">
                      <p className="text-[9px] font-bold uppercase tracking-widest text-amber-500">Módulos inclusos:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {item.topics.map((topic, indexTopic) => (
                          <div key={indexTopic} className="flex items-start gap-2 text-xs text-neutral-300">
                            <span className="text-amber-500 shrink-0 font-mono text-[10px]/none select-none">▪</span>
                            <span>{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Outcome Deliverables */}
                    <div className="p-4 bg-black/30 border border-white/10 flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-amber-500">Resultado da semana:</p>
                        <p className="text-white text-xs mt-1 leading-relaxed font-semibold">
                          {item.outcome}
                        </p>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Floating Call-to-action warning */}
        <div className="mt-12 p-6 border border-[#141414]/15 bg-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-start gap-3">
            <Calendar className="h-4 w-4 text-[#141414]/50 shrink-0 mt-0.5" />
            <div className="text-left text-xs bg-white">
              <p className="font-bold uppercase tracking-wider text-[#141414]">Vagas limitadas por turma para acompanhamento próximo</p>
              <p className="text-[#141414]/60 mt-0.5">Mantemos turmas pequenas para dar mentoria transparente e transparente a cada aluno.</p>
            </div>
          </div>
          <a
            href="#inscricao"
            className="px-6 py-3 bg-[#141414] hover:bg-black text-[#FAF9F6] font-sans font-bold text-xs uppercase tracking-widest transition-colors flex items-center gap-1.5 shrink-0"
          >
            <span>Matrícula Imediata</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
