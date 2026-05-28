import React, { useState } from "react";
import { FAQ_LIST } from "../data";
import { HelpCircle, Plus, Minus } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 md:py-32 bg-[#F3EFE9] relative border-b border-[#141414]/10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Header section */}
        <div className="text-left mb-16">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-900 border-b border-amber-900/10 pb-1">Dúvidas comuns</p>
          <h2 className="font-serif font-light text-3xl sm:text-4xl text-[#141414] mt-5 tracking-tight leading-tight">
            Perguntas Frequentes
          </h2>
          <p className="mt-4 text-[#141414]/75  font-sans text-sm sm:text-base font-light">
            Compilamos as respostas das principais dúvidas enviadas diariamente sobre a estrutura prática das aulas e o método de validação.
          </p>
        </div>

        {/* Collapsible FAQ Accordion Card */}
        <div className="space-y-4 font-sans">
          {FAQ_LIST.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-white border border-[#141414]/15 hover:border-[#141414] transition-all overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer transition-colors hover:bg-neutral-50"
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <span className="font-mono text-xs font-bold text-[#141414]/40 shrink-0">[ ? ]</span>
                    <span className="font-serif font-bold text-[#141414] text-sm sm:text-base leading-snug">
                      {faq.question}
                    </span>
                  </div>

                  <div className="font-mono text-xs text-[#141414]/50 shrink-0">
                    {isOpen ? "[ - ]" : "[ + ]"}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-left border-t border-[#141414]/10 animate-slide-down">
                    <p className="text-[#141414]/75 font-sans text-xs sm:text-sm leading-relaxed font-light">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Dynamic customer reassurance bio */}
        <div className="mt-14 p-6 border border-[#141414]/15 bg-white text-[#141414] flex flex-col sm:flex-row items-center justify-between gap-5 text-left shadow-sm">
          <div className="space-y-1">
            <p className="font-serif font-bold text-sm text-[#141414]">Não encontrou sua resposta aqui?</p>
            <p className="text-[#141414]/60 text-xs font-light">Nosso suporte direto responde em menos de 10 minutos!</p>
          </div>
          <a
            href="#inscricao"
            className="px-5 py-2.5 bg-[#141414] hover:bg-black text-[#FAF9F6] font-sans font-bold text-xs uppercase tracking-widest transition-all whitespace-nowrap block text-center"
          >
            Falar no WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}
