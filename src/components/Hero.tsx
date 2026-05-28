import React, { useState, useEffect } from "react";
import { ArrowRight, ShieldCheck, Play, Award, Stars, Flame, Clock } from "lucide-react";

interface HeroProps {
  onStartQuiz: () => void;
  onGoToSignup: () => void;
}

export default function Hero({ onStartQuiz, onGoToSignup }: HeroProps) {
  const [timeLeft, setTimeLeft] = useState({ horas: 11, minutos: 42, segundos: 0 });

  // Simple simulated countdown that ticks
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.segundos > 0) {
          return { ...prev, segundos: prev.segundos - 1 };
        } else if (prev.minutos > 0) {
          return { ...prev, minutos: prev.minutos - 1, segundos: 59 };
        } else if (prev.horas > 0) {
          return { horas: prev.horas - 1, minutos: 59, segundos: 59 };
        } else {
          return { horas: 12, minutos: 0, segundos: 0 }; // Loop/reset
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNum = (num: number) => num.toString().padStart(2, "0");

  return (
    <section id="hero" className="relative overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32 bg-[#FAF9F6] text-[#141414] border-b border-[#141414]/10">
      {/* Editorial structural thin guidelines */}
      <div className="absolute top-0 left-0 bottom-0 w-px bg-[#141414]/5 hidden lg:block" style={{ left: "10%" }} />
      <div className="absolute top-0 right-0 bottom-0 w-px bg-[#141414]/5 hidden lg:block" style={{ right: "10%" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Hero text */}
          <div className="lg:col-span-7 flex flex-col items-start gap-8 text-left">
            <div className="inline-flex items-center gap-2 border-b border-[#141414]/15 pb-2 text-[10px] uppercase font-bold tracking-[0.3em] text-[#141414]/80">
              <Stars className="h-3.5 w-3.5 text-amber-900" />
              <span>Lançamento Exclusivo • Escola de Negócios</span>
            </div>

            <h1 className="font-serif font-light text-4xl sm:text-5xl lg:text-6xl text-[#141414] tracking-tight leading-[1.1] max-w-2xl">
              Transforme ideias simples em seu <span className="font-serif italic font-normal text-amber-900">primeiro negócio lucrativo.</span>
            </h1>

            <p className="font-sans text-base md:text-lg text-[#141414]/75 max-w-xl leading-relaxed font-light">
              O manual prático, livre de teorias acadêmicas burocráticas, desenhado de forma simples para guiar quem está dando o primeiríssimo passo rumo à autonomia financeira.
            </p>

            {/* Countdown Banner Editorial Style */}
            <div className="w-full max-w-lg mt-2 p-5 border border-[#141414]/15 bg-[#FAF9F6] flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-3">
                <div className="p-2 border border-[#141414]/10 rounded bg-[#141414]/5 text-[#141414] mt-0.5">
                  <Clock className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-[#141414]/50 text-[9px] font-bold uppercase tracking-widest">A oferta expira em:</p>
                  <p className="text-[#141414] text-xs font-bold uppercase tracking-wider mt-0.5">Preço promocional pré-venda</p>
                </div>
              </div>
              <div className="flex items-center gap-2 font-mono text-lg font-bold">
                <div className="bg-white px-3 py-2 border border-[#141414]/10 flex flex-col items-center">
                  <span className="text-[#141414]">{formatNum(timeLeft.horas)}</span>
                  <span className="text-[8px] text-[#141414]/40 font-sans font-bold tracking-widest">HORAS</span>
                </div>
                <span className="text-[#141414]/30 -mt-4">:</span>
                <div className="bg-white px-3 py-2 border border-[#141414]/10 flex flex-col items-center">
                  <span className="text-[#141414]">{formatNum(timeLeft.minutos)}</span>
                  <span className="text-[8px] text-[#141414]/40 font-sans font-bold tracking-widest">MINUTOS</span>
                </div>
                <span className="text-[#141414]/30 -mt-4">:</span>
                <div className="bg-white px-3 py-2 border border-[#141414]/10 flex flex-col items-center">
                  <span className="text-[#141414]">{formatNum(timeLeft.segundos)}</span>
                  <span className="text-[8px] text-[#141414]/40 font-sans font-bold tracking-widest">SEG</span>
                </div>
              </div>
            </div>

            {/* Action buttons with strict Editorial style */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
              <button
                onClick={onGoToSignup}
                className="group px-8 py-4 bg-[#141414] hover:bg-black text-[#FAF9F6] font-sans font-bold text-xs uppercase tracking-widest active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Garantir vaga com desconto</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onStartQuiz}
                className="px-6 py-4 border border-[#141414]/25 bg-transparent hover:bg-[#141414]/5 text-[#141414] font-sans font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Medir Perfil Empreendedor</span>
                <span className="text-amber-900 border border-amber-900/30 text-[9px] uppercase bg-amber-900/5 px-2 py-0.5 font-bold tracking-wider">Quiz</span>
              </button>
            </div>

            {/* Micro value badges editorial thin lines */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#141414]/10 pt-6 mt-4 w-full text-[#141414]/60 text-[10px] uppercase font-bold tracking-wider">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#141414]/40 shrink-0" />
                <span>Risco Zero <br className="hidden sm:inline" /> 15d Garantia</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#141414]/40 shrink-0" />
                <span>Certificado <br className="hidden sm:inline" /> Digital Emissor</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-[#141414]/40 shrink-0" />
                <span>Suporte <br className="hidden sm:inline" /> Com Facilitadores</span>
              </div>
            </div>
          </div>

          {/* Graphical Mockup / Interaction Block on Right - Fine-Art Framing */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative mx-auto max-w-[360px] sm:max-w-[400px]">
              
              {/* Minimal Framed Editorial Box */}
              <div className="relative bg-white border border-[#141414]/15 p-2 overflow-hidden shadow-sm">
                <div className="border border-[#141414]/10 p-3 space-y-4">
                  
                  {/* Fine Header Label */}
                  <div className="border-b border-[#141414]/10 pb-3 flex items-center justify-between">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#141414]/45">Dossier Digital</span>
                    <span className="text-[9px] px-2 py-0.5 border border-amber-900/30 text-amber-900 font-bold uppercase tracking-wider">Acesso imediato</span>
                  </div>

                  {/* Editorial Photo Frame */}
                  <div className="relative h-56 bg-[#FAF9F6] flex items-center justify-center group overflow-hidden border border-[#141414]/10">
                    <img
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600"
                      alt="Negócios na Prática"
                      className="absolute inset-0 w-full h-full object-cover filter grayscale hover:grayscale-0 contrast-[1.05] transition-all duration-700 pointer-events-none"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#141414]/5 mix-blend-multiply" />
                    
                    {/* Play button Styled as Elegant Circle Overlay */}
                    <a
                      href="#inscricao"
                      className="relative w-12 h-12 rounded-full border border-white/40 bg-white/10 hover:bg-white text-white hover:text-black font-semibold transition-all hover:scale-105 backdrop-blur-sm shadow-md z-10 cursor-pointer flex items-center justify-center"
                    >
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    </a>

                    <div className="absolute bottom-3 left-3 bg-black text-white px-2.5 py-1 text-[8px] font-mono tracking-widest uppercase">
                      Aula Exemplo: 14:24 min
                    </div>
                  </div>

                  {/* Dashboard Content List */}
                  <div className="space-y-4 pt-2">
                    <h3 className="font-serif text-lg font-light text-[#141414] tracking-tight">O que você vai dominar:</h3>
                    
                    <div className="space-y-3.5">
                      <div className="flex items-start gap-3">
                        <span className="text-[10px] font-mono text-[#141414]/40 mt-0.5">[01]</span>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#141414]">Validação Lucrativa</p>
                          <p className="text-[#141414]/60 text-[11px] mt-0.5">Encontre clientes de teste pagantes antes de construir um produto complexo.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <span className="text-[10px] font-mono text-[#141414]/40 mt-0.5">[02]</span>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#141414]">Estrutura Descomplicada</p>
                          <p className="text-[#141414]/60 text-[11px] mt-0.5">Como se posicionar e resolver impostos básicos sem precisar de consultorias caríssimas.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span className="text-[10px] font-mono text-[#141414]/40 mt-0.5">[03]</span>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#141414]">Máquina de Atração</p>
                          <p className="text-[#141414]/60 text-[11px] mt-0.5">Funil orgânico simples usando mídias sociais para atrair pessoas interessadas.</p>
                        </div>
                      </div>
                    </div>

                    {/* Quick student counters */}
                    <div className="border-t border-[#141414]/10 pt-4 flex items-center justify-between text-[10px] uppercase font-bold tracking-wider text-[#141414]/65">
                      <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-900" />
                        <span>Vagas abertas este mês</span>
                      </span>
                      <span>Nota 4.9/5 ★</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
