import React from "react";
import { Check, X, ShieldAlert, Zap, TrendingUp, DollarSign, Clock, HelpCircle } from "lucide-react";

export default function About() {
  const painPoints = [
    "Precisa de dezenas de milhares de reais investidos logo no primeiro dia.",
    "Formulários governamentais extremamente burocráticos e difíceis de preencher sozinho.",
    "Criação de planos de negócios gigantescos de 80 páginas que ninguém lê.",
    "Risco gigante de quebrar e amargar dívidas financeiras estressantes."
  ];

  const valueSolutions = [
    "Descubra se o negócio é viável gastando literalmente R$ 0 com nossa técnica de validação rápida.",
    "Passo a passo simplificado para MEI com explicações de 10 minutos focadas.",
    "Foco em colocar o MVP (Produto Mínimo Viável) no ar e colher feedback em 5 dias.",
    "Garantia blindada de teste seguro autossuficiente e suporte comunitário constante."
  ];

  return (
    <section id="sobre" className="py-24 md:py-32 bg-[#F3EFE9] relative border-b border-[#141414]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-left max-w-3xl mb-16 md:mb-24">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-900 mb-3">CONTRAPONTO METODOLÓGICO</p>
          <h2 className="font-serif font-light text-3xl sm:text-4xl lg:text-5xl text-[#141414] tracking-tight leading-tight">
            Por que as escolas tradicionais de negócios estão <span className="font-serif italic font-normal text-amber-900">completamente desatualizadas?</span>
          </h2>
          <p className="mt-5 text-[#141414]/75 font-sans text-sm sm:text-base leading-relaxed max-w-2xl font-light">
            A maioria dos cursos ensina teoria corporativa criada na década de 1980 para grandes indústrias. Nós criamos um método cirúrgico focado no pequeno empreendedor moderno do mundo digital.
          </p>
        </div>

        {/* Contrast Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-24">
          
          {/* Path of Pain (Traditional) */}
          <div className="p-8 bg-white border border-[#141414]/15 relative flex flex-col justify-between shadow-sm">
            <div>
              <div className="inline-flex items-center gap-2 border-b border-[#141414]/10 pb-1.5 text-[9px] font-bold uppercase tracking-widest text-[#141414]/60 mb-6">
                <ShieldAlert className="h-3 w-3 text-red-900" />
                <span>O Caminho Tradicional Acadêmico</span>
              </div>
              <h3 className="font-serif text-xl font-light text-[#141414] mb-6">
                A teoria clássica que te paralisa pelo medo
              </h3>
              <ul className="space-y-4">
                {painPoints.map((pain, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[9px] font-mono text-[#141414]/40 mt-1">[0{i+1}]</span>
                    <span className="text-[#141414]/75 text-xs leading-relaxed">{pain}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="border-t border-[#141414]/15 pt-6 mt-8 flex items-center gap-3">
              <span className="text-red-900 text-xs font-mono font-bold">[!]</span>
              <p className="text-[11px] uppercase tracking-wider text-[#141414]/60 font-bold">Leva em média 6 meses para planejar e arrisca muito capital.</p>
            </div>
          </div>

          {/* Path of Gain (Our Class) */}
          <div className="p-8 bg-[#141414] text-white relative flex flex-col justify-between shadow-md">
            <div>
              <div className="inline-flex items-center gap-2 border-b border-white/10 pb-1.5 text-[9px] font-bold uppercase tracking-widest text-amber-500 mb-6 font-sans">
                <Zap className="h-3 w-3 fill-amber-500 text-amber-500" />
                <span>MÉTODO INICIAR.hub</span>
              </div>
              <h3 className="font-serif text-xl font-light text-white mb-6">
                Acelerador Prático de Validação
              </h3>
              <ul className="space-y-4 font-sans">
                {valueSolutions.map((sol, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[9px] font-mono text-amber-500/80 mt-1">[✓]</span>
                    <span className="text-neutral-300 text-xs leading-relaxed">{sol}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-6 mt-8 flex items-center gap-3">
              <span className="text-amber-500 font-bold text-xs font-mono">[⚡]</span>
              <p className="text-[11px] uppercase tracking-wider text-amber-500 font-bold">Valide em até 5 dias e cresça de forma totalmente auto-sustentada.</p>
            </div>
          </div>

        </div>

        {/* Who is it for Section */}
        <div className="border-t border-[#141414]/10 pt-20">
          <div className="text-left mb-12">
            <h3 className="font-serif text-2xl font-light text-[#141414] tracking-tight">Estes perfis se encaixam perfeitamente na nossa metodologia:</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white p-6 border border-[#141414]/10 hover:border-[#141414] transition-all flex flex-col gap-4 text-left shadow-sm">
              <div className="text-xs font-mono text-amber-900 font-bold">[CLT TRANSITION]</div>
              <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#141414]">Transição Segura</h4>
              <p className="text-[11px] text-[#141414]/75 leading-relaxed">
                Quer sair da rodinha do hamster trabalhando para terceiros, mas precisa aprender a conciliar o plano com prudência econômica real.
              </p>
            </div>

            <div className="bg-white p-6 border border-[#141414]/10 hover:border-[#141414] transition-all flex flex-col gap-4 text-left shadow-sm">
              <div className="text-xs font-mono text-amber-900 font-bold">[LIBERAL PRO]</div>
              <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#141414]">Prestadores de Serviço</h4>
              <p className="text-[11px] text-[#141414]/75 leading-relaxed">
                Designers, programadores, redatores ou consultores que vendem sua hora e querem entender como formatar produtos escaláveis de alta margem.
              </p>
            </div>

            <div className="bg-white p-6 border border-[#141414]/10 hover:border-[#141414] transition-all flex flex-col gap-4 text-left shadow-sm">
              <div className="text-xs font-mono text-amber-900 font-bold">[BOUTIQUE BRANDS]</div>
              <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#141414]">Marcas Próprias</h4>
              <p className="text-[11px] text-[#141414]/75 leading-relaxed">
                Pessoas de gastronomia, e-commerce, artesanato personalizado ou brechós que querem expandir o amadorismo e ganhar profissionalismo real.
              </p>
            </div>

            <div className="bg-white p-6 border border-[#141414]/10 hover:border-[#141414] transition-all flex flex-col gap-4 text-left shadow-sm">
              <div className="text-xs font-mono text-amber-900 font-bold">[EXPLORER SEEKER]</div>
              <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#141414]">Iniciante Sem Ideia</h4>
              <p className="text-[11px] text-[#141414]/75 leading-relaxed">
                Tem uma vontade inabalável de criar seu próprio projeto profissional, mas sente que falta a clareza técnica básica para agir.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
