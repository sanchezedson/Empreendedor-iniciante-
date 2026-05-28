import React, { useState, useEffect } from "react";
import { Lead } from "../types";
import { Check, Mail, Phone, User, Award, Ticket, Sparkles, HelpCircle, Download, CheckCircle2 } from "lucide-react";

interface RegistrationFormProps {
  quizProfile: string;
  onLeadAdded: () => void;
}

export default function RegistrationForm({ quizProfile, onLeadAdded }: RegistrationFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    experience: " CLT querendo transição segura",
    businessIdea: ""
  });

  const [loading, setLoading] = useState(false);
  const [registeredLead, setRegisteredLead] = useState<Lead | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Auto-fill experience type based on Quiz result
  useEffect(() => {
    if (quizProfile) {
      let experienceMapping = "";
      if (quizProfile === "Planejador Prudente") experienceMapping = "Iniciante com receio financeiro";
      else if (quizProfile === "Sonhador Focado") experienceMapping = "Iniciante com múltiplas ideias";
      else if (quizProfile === "Construtor Obstinado") experienceMapping = "Obstinado pronto para agir";

      setFormData((prev) => ({
        ...prev,
        experience: experienceMapping,
        businessIdea: prev.businessIdea || `Diagnóstico gerado: perfil ${quizProfile}`
      }));
    }
  }, [quizProfile]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "O nome é obrigatório.";
    if (!formData.email.trim()) {
      errs.email = "O email é obrigatório.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Insira um endereço de email válido.";
    }
    if (!formData.whatsapp.trim()) {
      errs.whatsapp = "O WhatsApp é obrigatório para receber os bônus.";
    } else if (formData.whatsapp.replace(/\D/g, "").length < 10) {
      errs.whatsapp = "Insira um número de telefone com DDD válido.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    // Simulate submission delay
    setTimeout(() => {
      const newLead: Lead = {
        id: "VIP-" + Math.floor(100000 + Math.random() * 900000),
        name: formData.name,
        email: formData.email,
        whatsapp: formData.whatsapp,
        experience: formData.experience,
        businessIdea: formData.businessIdea || "Nenhuma informada",
        registeredAt: new Date().toLocaleString("pt-BR")
      };

      // Save to localStorage leads
      const existingLeadsStr = localStorage.getItem("iniciar_leads");
      const existingLeads: Lead[] = existingLeadsStr ? JSON.parse(existingLeadsStr) : [];
      existingLeads.unshift(newLead);
      localStorage.setItem("iniciar_leads", JSON.stringify(existingLeads));

      setRegisteredLead(newLead);
      setLoading(false);
      onLeadAdded(); // Notify parent of updated lead count
    }, 1200);
  };

  const handleResetForm = () => {
    setFormData({
      name: "",
      email: "",
      whatsapp: "",
      experience: "CLT querendo transição segura",
      businessIdea: ""
    });
    setRegisteredLead(null);
    setErrors({});
  };

  // Ticket download simulation/tip
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="inscricao" className="py-24 md:py-32 bg-[#141414] text-[#FAF9F6] relative border-b border-white/5">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Slogan and value arguments */}
          <div className="lg:col-span-6 flex flex-col items-start text-left gap-6">
            <span className="px-3 py-1 bg-white/5 text-amber-500 border border-white/10 text-[10px] font-bold uppercase tracking-widest">
              🎁 Credenciamento Antecipado • Sem Custos
            </span>
            <h2 className="font-serif font-light text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
              Faça parte da primeira geração de <span className="font-serif italic font-normal text-amber-500">Fundadores VIP</span>.
            </h2>
            <p className="font-sans text-neutral-300 leading-relaxed font-light text-sm sm:text-base">
              Ao preencher seus dados básicos hoje, você sai na frente com benefícios que não estarão disponíveis após o lançamento oficial:
            </p>

            {/* List of benefits */}
            <div className="space-y-4 w-full">
              <div className="flex items-start gap-3">
                <span className="text-[10px] font-mono text-amber-500 mt-0.5 shrink-0">[✗]</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FAF9F6]">Acesso prioritário grátis ao Módulo 1</p>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed">Liberação instantânea das primeira semanas de aula prática para você estruturar o rascunho de seu negócio.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-[10px] font-mono text-amber-500 mt-0.5 shrink-0">[✗]</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FAF9F6]">Calculadora Construtora de Preço</p>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed">Nossa famosa ferramenta de simulação de margem que indica exatamente quanto cobrar para cobrir seus impostos mínimos.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-[10px] font-mono text-amber-500 mt-0.5 shrink-0">[✗]</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FAF9F6]">Vaga Preservada com Desconto Exclusivo</p>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed">Apenas os que se cadastram na lista inicial de prioridade ganham acesso ao preço promocional vitalício de lançamento.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form / Ticket wrapper */}
          <div className="lg:col-span-6">
            {!registeredLead ? (
              /* Core lead form */
              <div className="bg-white border border-[#141414]/15 p-6 sm:p-10 shadow-lg text-[#141414] relative">
                
                <div className="text-left mb-6 border-b border-[#141414]/10 pb-4">
                  <h3 className="font-serif text-xl font-light text-[#141414]">Matrícula VIP Curta</h3>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[#141414]/50 mt-1">Inscreva-se em 20 segundos e garanta seus bônus imediatos.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 text-left font-sans">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-[#141414]/55 flex items-center gap-1">
                      <User className="h-3 w-3" />
                      <span>Nome Completo</span>
                    </label>
                    <input
                      type="text"
                      className={`w-full bg-[#FAF9F6] border rounded-none px-4 py-3 text-xs text-[#141414] placeholder-[#141414]/40 focus:outline-none focus:border-[#141414] font-sans transition-all ${
                        errors.name ? "border-rose-500" : "border-[#141414]/15"
                      }`}
                      placeholder="Ex: João da Silva Santos"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    {errors.name && <p className="text-rose-500 text-[9px] uppercase font-bold tracking-widest">{errors.name}</p>}
                  </div>

                  {/* Email & Whatsapp details in column or row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-[#141414]/55 flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        <span>E-mail</span>
                      </label>
                      <input
                        type="email"
                        className={`w-full bg-[#FAF9F6] border rounded-none px-4 py-3 text-xs text-[#141414] placeholder-[#141414]/40 focus:outline-none focus:border-[#141414] font-sans transition-all ${
                          errors.email ? "border-rose-500" : "border-[#141414]/15"
                        }`}
                        placeholder="Ex: joao@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                      {errors.email && <p className="text-rose-500 text-[9px] uppercase font-bold tracking-widest">{errors.email}</p>}
                    </div>

                    {/* WhatsApp */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-[#141414]/55 flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        <span>Celular (WhatsApp com DDD)</span>
                      </label>
                      <input
                        type="tel"
                        className={`w-full bg-[#FAF9F6] border rounded-none px-4 py-3 text-xs text-[#141414] placeholder-[#141414]/40 focus:outline-none focus:border-[#141414] font-sans transition-all ${
                          errors.whatsapp ? "border-rose-500" : "border-[#141414]/15"
                        }`}
                        placeholder="Ex: (11) 99999-9999"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      />
                      {errors.whatsapp && <p className="text-rose-500 text-[9px] uppercase font-bold tracking-widest">{errors.whatsapp}</p>}
                    </div>
                  </div>

                  {/* Level Option selection */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-[#141414]/55 flex items-center gap-1">
                      <Award className="h-3 w-3" />
                      <span>Seu maior objetivo de negócio</span>
                    </label>
                    <select
                      className="w-full bg-[#FAF9F6] border border-[#141414]/15 rounded-none px-4 py-3 text-xs text-[#141414] focus:outline-none focus:border-[#141414] font-sans select-custom cursor-pointer"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    >
                      <option value="CLT querendo transição segura">CLT querendo planejar transição segura</option>
                      <option value="Autônomo batalhando foco comercial">Autônomo precisando de escala de agência/serviço</option>
                      <option value="Artesão / Vendedor Orgânico">Dono de e-commerce, quitutes ou artesanatos físicos</option>
                      <option value="Iniciante completo procurando ideias">Apenas vontade, sem nenhuma ideia definida ainda</option>
                      <option value="Iniciante com receio financeiro">Preocupado em perder dinheiro ou falhar</option>
                      <option value="Iniciante com múltiplas ideias">Muitas ideias concorrendo ao mesmo tempo</option>
                      <option value="Obstinado pronto para agir">Pé no acelerador, querendo focar em clientes amanhã</option>
                    </select>
                  </div>

                  {/* Business Idea detail (Optional) */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-[#141414]/55 flex items-center gap-1">
                      <HelpCircle className="h-3 w-3" />
                      <span>O que quer vender? (Opcional)</span>
                    </label>
                    <textarea
                      rows={2}
                      className="w-full bg-[#FAF9F6] border border-[#141414]/15 rounded-none p-4 text-xs text-[#141414] placeholder-[#141414]/40 focus:outline-none focus:border-[#141414] font-sans resize-none transition-all"
                      placeholder="Ex: Quero abrir uma consultoria de design, revender semijoias, ou criar um curso fitness..."
                      value={formData.businessIdea}
                      onChange={(e) => setFormData({ ...formData, businessIdea: e.target.value })}
                    />
                  </div>

                  {configSubmitButton(loading)}
                </form>
              </div>
            ) : (
              /* Creative custom Printable Launch Pass Ticket Mockup */
              <div className="bg-white border border-[#141414] p-6 sm:p-8 text-[#141414] relative animate-scale-up">
                
                <div className="text-center mb-6">
                  <h3 className="font-serif text-xl font-light text-[#141414]">Passaporte VIP Liberado</h3>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[#141414]/40 mt-1">Sua credencial de fundador VIP exclusiva foi impressa abaixo.</p>
                </div>

                {/* Printable Ticket Shape block */}
                <div className="bg-[#FAF9F6] text-slate-950 p-6 border border-[#141414]/15 relative overflow-hidden font-mono shadow-sm text-left leading-normal">
                  <div className="flex items-center justify-between border-b border-dashed border-[#141414]/20 pb-4 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Ticket className="h-4 w-4 text-amber-900 fill-current" />
                      <span className="font-sans font-bold text-slate-900 text-xs">INICIAR.hub VIP PASS</span>
                    </div>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded border border-emerald-900/30 text-emerald-950 uppercase font-mono tracking-widest">VIP PASS</span>
                  </div>

                  {/* Core ticket variables */}
                  <div className="space-y-3 text-xs">
                    <div>
                      <p className="text-[9px] text-[#141414]/50 font-bold uppercase tracking-widest">Código da Matrícula</p>
                      <p className="text-sm font-extrabold text-slate-900">{registeredLead.id}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[9px] text-[#141414]/50 font-bold uppercase tracking-widest">Titular</p>
                        <p className="text-xs font-bold text-slate-800 truncate">{registeredLead.name}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-[#141414]/50 font-bold uppercase tracking-widest">Contato</p>
                        <p className="text-xs font-bold text-slate-800">{registeredLead.whatsapp}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[9px] text-[#141414]/50 font-bold uppercase tracking-widest">Foco do Aluno</p>
                        <p className="text-[10px] font-bold text-slate-800 antialiased truncate">{registeredLead.experience}</p>
                      </div>
                      <div>
                        <p className="text-[9px] text-[#141414]/50 font-bold uppercase tracking-widest">Inscrito em</p>
                        <p className="text-[10px] font-bold text-slate-800 font-mono">{registeredLead.registeredAt.split(",")[0]}</p>
                      </div>
                    </div>
                  </div>

                  {/* Simulated barcode */}
                  <div className="border-t border-dashed border-[#141414]/20 pt-4 mt-5">
                    <p className="text-[9px] text-[#141414]/50 font-bold uppercase tracking-widest mb-2">Simulação de Código de Barras VIP</p>
                    <div className="flex items-center justify-between gap-1 h-8 opacity-85">
                      {[...Array(19)].map((_, i) => (
                        <span
                          key={i}
                          className="bg-[#141414] h-full"
                          style={{
                            width: i % 3 === 0 ? "5px" : i % 2 === 0 ? "2px" : "3px",
                            opacity: i % 4 === 0 ? "0.6" : "1"
                          }}
                        />
                      ))}
                    </div>
                    <p className="text-center text-[10px] text-slate-400 font-mono font-medium tracking-widest mt-1">4587 9002 0184 7511</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center text-xs font-sans">
                  <button
                    onClick={handlePrint}
                    className="flex-1 py-3 px-4 bg-[#141414] hover:bg-black text-[10px] font-bold uppercase tracking-widest text-[#FAF9F6] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    <span>Imprimir Formulário de Inscrição</span>
                  </button>

                  <button
                    onClick={handleResetForm}
                    className="py-3 px-5 border border-[#141414]/20 text-[#141414] text-[10px] font-bold uppercase tracking-widest hover:border-black hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    <span>Fazer Outro</span>
                  </button>
                </div>

                <div className="mt-4 p-4 border border-amber-900/15 bg-amber-900/5 text-xs text-amber-950 font-sans leading-relaxed">
                  🚀 <strong>O que fazer agora?</strong> Os links do Módulo 1 e os materiais foram emitidos para o email (<strong>{registeredLead.email}</strong>) e enviamos suas orientações iniciais no seu WhatsApp. Desejamos bons estudos!
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

function configSubmitButton(loading: boolean) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={`w-full py-4 px-6 bg-[#141414] hover:bg-black text-[#FAF9F6] font-sans font-bold text-xs uppercase tracking-widest transition-all text-center flex items-center justify-center gap-2 cursor-pointer ${
        loading ? "opacity-65 cursor-not-allowed" : "hover:brightness-110"
      }`}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 00 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>Emitindo seu registro VIP...</span>
        </span>
      ) : (
        <span className="flex items-center gap-2">
          <span>Emitir Credencial de Fundador VIP</span>
        </span>
      )}
    </button>
  );
}
