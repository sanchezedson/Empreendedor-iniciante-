import React, { useState } from "react";
import { QUIZ_QUESTIONS } from "../data";
import { HelpCircle, ChevronRight, RotateCcw, Award, CheckCircle, Lightbulb, TrendingUp } from "lucide-react";

interface QuizProps {
  onQuizComplete: (profile: string) => void;
}

export default function Quiz({ onQuizComplete }: QuizProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [answersFeedback, setAnswersFeedback] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelectOption = (score: number, feedback: string) => {
    const updatedScores = [...scores, score];
    const updatedFeedback = [...answersFeedback, feedback];
    setScores(updatedScores);
    setAnswersFeedback(updatedFeedback);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
      // Calculate final Profile
      const totalScore = updatedScores.reduce((a, b) => a + b, 0);
      const profileName = getProfileName(totalScore);
      onQuizComplete(profileName);
    }
  };

  const getProfileName = (totalScore: number) => {
    if (totalScore <= 8) return "Planejador Prudente";
    if (totalScore <= 12) return "Sonhador Focado";
    return "Construtor Obstinado";
  };

  const handleReset = () => {
    setCurrentStep(0);
    setScores([]);
    setAnswersFeedback([]);
    setIsCompleted(false);
  };

  const totalScore = scores.reduce((a, b) => a + b, 0);

  const renderResult = () => {
    const finalProfile = getProfileName(totalScore);
    
    // Customize result box
    let title = "";
    let desc = "";
    let recommendation = "";
    let ColorClass = "";

    if (finalProfile === "Planejador Prudente") {
      title = "O Planejador Prudente";
      desc = "Você é uma pessoa que valoriza muito a segurança e a racionalidade prática. Prefere colocar o pé na areia com cuidado do que dar saltos cegos no escuro. Seu principal desafio é o medo de errar, o que às vezes gera 'paralisia por análise'.";
      recommendation = "Para você, o curso é perfeito porque nossa metodologia foca em validação com R$ 0. Você vai testar a demanda real sem arriscar suas economias e sem registrar patentes ou sites luxuosos antes da hora.";
      ColorClass = "border-[#141414]/20 bg-white text-[#141414]";
    } else if (finalProfile === "Sonhador Focado") {
      title = "O Sonhador Focado";
      desc = "Você transborda ideias inspiradoras e tem um grande impulso para criar soluções incríveis. No entanto, por ter muitas paixões, às vezes se dispersa desenvolvendo múltiplos projetos não validados e perdendo o foco crucial do cliente de nicho.";
      recommendation = "Nossa aceleração ajudará você a filtrar sua melhor ideia nas primeiras 24 horas, criando um plano de ação objetivo focado exclusivamente em atrair seus primeiros 15 clientes de verdade.";
      ColorClass = "border-[#141414]/20 bg-white text-[#141414]";
    } else {
      title = "O Construtor Obstinado";
      desc = "Você tem muito 'sangue nos olhos' e prefere colocar a mão na massa imediatamente. Sua força motriz é a velocidade e a adaptabilidade. Seu maior risco é se atropelar em detalhes financeiros, burocracia básica ou precificar seus serviços barato demais.";
      recommendation = "Você absorverá com muita velocidade nossos módulos de Finanças Lucrativas e Roteiros de Copywriting Avançados. Te ajudaremos a colocar ordem estratégica no seu furacão de ações.";
      ColorClass = "border-[#141414]/20 bg-white text-[#141414]";
    }

    return (
      <div className="space-y-6 animate-fade-in text-[#141414]">
        <div className={`p-6 sm:p-8 border ${ColorClass} flex flex-col md:flex-row gap-6 items-start text-left`}>
          <div className="space-y-3 font-sans">
            <span className="text-[9px] font-bold uppercase tracking-widest text-amber-900">[ Perfil Empreendedor Detectado ]</span>
            <h4 className="font-serif font-light text-2xl tracking-tight text-[#141414]">{title}</h4>
            <p className="text-xs leading-relaxed text-[#141414]/75 mt-2">{desc}</p>
            <div className="pt-4 border-t border-[#141414]/10 mt-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#141414]">Recomendação Estratégica:</p>
              <p className="text-xs mt-1 text-[#141414]/80 leading-relaxed font-light">{recommendation}</p>
            </div>
          </div>
        </div>

        {/* Action point */}
        <div className="bg-[#141414] text-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left font-sans">
            <p className="text-xs uppercase font-bold tracking-widest text-[#FAF9F6]">Perfil salvo com sucesso!</p>
            <p className="text-neutral-400 text-[11px] mt-0.5 font-light">Seu diagnóstico será preenchido automaticamente na sua inscrição abaixo.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <button
              onClick={handleReset}
              className="px-4 py-2 text-[10px] uppercase font-bold tracking-widest border border-white/20 hover:border-white text-neutral-300 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Refazer</span>
            </button>
            <a
              href="#inscricao"
              onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector("#inscricao");
                if (target) {
                  target.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="px-5 py-2.5 text-[10px] uppercase font-bold tracking-widest bg-white text-black hover:bg-neutral-100 transition-all flex items-center gap-1 cursor-pointer"
            >
              <span>Ir para Lista</span>
              <ChevronRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    );
  };

  const progressPercent = Math.round(((currentStep + (isCompleted ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100);

  return (
    <section id="quiz" className="py-24 md:py-32 bg-[#F3EFE9] relative border-b border-[#141414]/10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative">

        <div className="bg-white border border-[#141414]/15 p-6 sm:p-10 shadow-sm text-center">
          
          {/* Progress Bar Header */}
          <div className="flex items-center justify-between mb-8 text-[10px] font-bold text-[#141414]/50 uppercase tracking-widest">
            <div className="flex items-center gap-1.5">
              <HelpCircle className="h-4 w-4 text-[#141414]/50" />
              <span>Diagnóstico Inicial</span>
            </div>
            <span>
              {isCompleted ? "Concluído" : `[ Pergunta ${currentStep + 1} de ${QUIZ_QUESTIONS.length} ]`}
            </span>
          </div>

          {/* Progress line */}
          <div className="w-full bg-[#141414]/5 h-0.5 overflow-hidden mb-10">
            <div
              className="bg-[#141414] h-full transition-all duration-300"
              style={{ width: `${Math.min(100, progressPercent)}%` }}
            />
          </div>

          {!isCompleted ? (
            <div className="space-y-8 animate-fade-in text-left">
              {/* Question Text */}
              <h3 className="font-serif font-light text-xl text-[#141414] leading-snug tracking-tight">
                {QUIZ_QUESTIONS[currentStep].text}
              </h3>

              {/* Options Stack */}
              <div className="flex flex-col gap-3 font-sans">
                {QUIZ_QUESTIONS[currentStep].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectOption(opt.score, opt.feedback)}
                    className="w-full p-4 text-left text-xs rounded-none border border-[#141414]/15 hover:border-[#141414] hover:bg-[#141414]/5 cursor-pointer text-[#141414]/80 hover:text-[#141414] transition-all duration-150 flex items-start gap-4"
                  >
                    <span className="font-mono text-[10px] font-bold tracking-widest text-[#141414]/50 mt-0.5 shrink-0 select-none">
                      [{String.fromCharCode(65 + i)}]
                    </span>
                    <span className="font-medium leading-relaxed">{opt.text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            renderResult()
          )}

        </div>
      </div>
    </section>
  );
}
