import React, { useState, useEffect } from "react";
import { Lead } from "../types";
import { X, Search, Download, Trash2, UserPlus, Users, Database, ShieldAlert, BadgeCheck } from "lucide-react";

interface LeadsDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  leads: Lead[];
  onRefreshLeads: () => void;
}

export default function LeadsDashboard({ isOpen, onClose, leads, onRefreshLeads }: LeadsDashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterExperiencia, setFilterExperiencia] = useState("all");

  if (!isOpen) return null;

  const handleDeleteAll = () => {
    if (confirm("Tem certeza que deseja apagar todos os leads cadastrados deste teste?")) {
      localStorage.removeItem("iniciar_leads");
      onRefreshLeads();
    }
  };

  const handlePopulateMocks = () => {
    const mocks: Lead[] = [
      {
        id: "VIP-845112",
        name: "Carlos Eduardo Mendes",
        email: "carlos_edu_mendes@outlook.com",
        whatsapp: "(11) 98745-1200",
        experience: "CLT querendo transição segura",
        businessIdea: "Pretendo montar uma agência boutique de copywriting para infoprodutores locais",
        registeredAt: new Date(Date.now() - 3600000 * 2).toLocaleString("pt-BR")
      },
      {
        id: "VIP-102554",
        name: "Mariana Alvarenga",
        email: "mari_alva_decor@gmail.com",
        whatsapp: "(21) 97412-5588",
        experience: "Autônomo precisando de escala de agência/serviço",
        businessIdea: "Sou designer de interiores autônoma, quero criar um método empacotado online de consultoria decorativa",
        registeredAt: new Date(Date.now() - 3600000 * 5).toLocaleString("pt-BR")
      },
      {
        id: "VIP-339810",
        name: "Felipe Torres Pires",
        email: "felipe.t.pires@gmail.com",
        whatsapp: "(31) 99321-4477",
        experience: "Apenas vontade, sem nenhuma ideia definida ainda",
        businessIdea: "Diagnóstico gerado: perfil Sonhador Focado. Quero descobrir em qual mercado investir",
        registeredAt: new Date(Date.now() - 3600000 * 12).toLocaleString("pt-BR")
      }
    ];

    const currentLeads = [...leads];
    // Add only if they don't already exist
    const updated = [...mocks.filter(m => !currentLeads.some(cl => cl.email === m.email)), ...currentLeads];
    localStorage.setItem("iniciar_leads", JSON.stringify(updated));
    onRefreshLeads();
  };

  const filtered = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.whatsapp.includes(searchTerm);
    
    const matchesFilter =
      filterExperiencia === "all" ||
      lead.experience.toLowerCase().includes(filterExperiencia.toLowerCase());

    return matchesSearch && matchesFilter;
  });

  const handleExportCSV = () => {
    if (leads.length === 0) {
      alert("Nenhum lead para exportar.");
      return;
    }

    const header = "ID;Nome;Email;WhatsApp;Objetivo de Carreira;Idéia Desejada;Criado Em\n";
    const rows = leads
      .map(
        (l) =>
          `"${l.id}";"${l.name}";"${l.email}";"${l.whatsapp}";"${l.experience}";"${l.businessIdea}";"${l.registeredAt}"`
      )
      .join("\n");
    
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + encodeURIComponent(header + rows);
    const link = document.createElement("a");
    link.setAttribute("href", csvContent);
    link.setAttribute("download", `leads_curso_empreendedores_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Group counters
  const totalCount = leads.length;
  const cltCount = leads.filter(l => l.experience.includes("CLT")).length;
  const autCount = leads.filter(l => l.experience.includes("Autônomo") || l.experience.includes("escala")).length;
  const noIdeaCount = leads.filter(l => l.experience.includes("vontade") || l.experience.includes("procurando")).length;

  return (
    <div className="fixed inset-0 z-50 bg-[#141414]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#141414] w-full max-w-5xl shadow-xl max-h-[85vh] flex flex-col overflow-hidden text-[#141414]">
        
        {/* Header Title */}
        <div className="bg-[#141414] text-[#FAF9F6] px-6 py-5 flex items-center justify-between border-b border-[#141414] shrink-0">
          <div className="flex items-center gap-3">
            <div className="text-left">
              <h3 className="font-serif text-lg leading-tight flex items-center gap-2">
                <span>Painel de Fundadores</span>
                <span className="text-[9px] border border-amber-900 bg-amber-900/10 text-amber-500 font-mono font-bold px-2 py-0.5 uppercase tracking-widest">Simulador CRM</span>
              </h3>
              <p className="text-[10px] text-neutral-400 font-sans mt-1 uppercase tracking-wider font-light">Mapeamento em tempo real dos cadastros no LocalStorage do navegador.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 px-2.5 border border-white/20 hover:border-white text-neutral-400 hover:text-white transition-colors cursor-pointer font-mono text-xs"
          >
            FECHAR [x]
          </button>
        </div>

        {/* Dashboard statistics summary banners */}
        <div className="p-6 bg-[#FAF9F6] border-b border-[#141414]/10 grid grid-cols-2 md:grid-cols-4 gap-4 shrink-0 font-sans">
          <div className="bg-white border border-[#141414]/10 p-4 flex items-center gap-3 shadow-sm">
            <div className="text-left">
              <p className="text-[9px] font-bold text-[#141414]/40 uppercase tracking-widest leading-none">Total Geral</p>
              <p className="text-2xl font-bold font-mono text-[#141414] mt-1">{totalCount}</p>
            </div>
          </div>

          <div className="bg-white border border-[#141414]/10 p-4 flex items-center gap-3 shadow-sm">
            <div className="text-left">
              <p className="text-[9px] font-bold text-[#141414]/40 uppercase tracking-widest leading-none">CLT Transição</p>
              <p className="text-2xl font-bold font-mono text-[#141414] mt-1">{cltCount}</p>
            </div>
          </div>

          <div className="bg-white border border-[#141414]/10 p-4 flex items-center gap-3 shadow-sm">
            <div className="text-left">
              <p className="text-[9px] font-bold text-[#141414]/40 uppercase tracking-widest leading-none">Autônomos</p>
              <p className="text-2xl font-bold font-mono text-[#141414] mt-1">{autCount}</p>
            </div>
          </div>

          <div className="bg-white border border-[#141414]/10 p-4 flex items-center gap-3 shadow-sm">
            <div className="text-left">
              <p className="text-[9px] font-bold text-[#141414]/40 uppercase tracking-widest leading-none">Sem Ideia Foco</p>
              <p className="text-2xl font-bold font-mono text-[#141414] mt-1">{noIdeaCount}</p>
            </div>
          </div>
        </div>

        {/* Search, filters & bulk actions */}
        <div className="p-6 border-b border-[#141414]/10 flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0 bg-white">
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* Search inputs */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400" />
              <input
                type="text"
                className="w-full pl-9 pr-4 py-2 border border-[#141414]/15 text-xs placeholder-[#141414]/40 focus:outline-none focus:border-black rounded-none"
                placeholder="Buscar por nome, e-mail..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filter select */}
            <select
              className="px-3 py-2 border border-[#141414]/15 rounded-none text-xs bg-white text-slate-800 focus:outline-none cursor-pointer"
              value={filterExperiencia}
              onChange={(e) => setFilterExperiencia(e.target.value)}
            >
              <option value="all">Objetivo (Todos)</option>
              <option value="CLT">CLT / Transição</option>
              <option value="Autônomo">Autônomos / Liberais</option>
              <option value="vontade">Sem ideia definida</option>
              <option value="Obstinado">Obstinado pronto para agir</option>
            </select>
          </div>

          <div className="flex gap-2 w-full sm:w-auto text-xs font-sans">
            {/* Dummy generator */}
            <button
              onClick={handlePopulateMocks}
              className="flex-1 sm:flex-none px-3 py-2 border border-[#141414]/15 hover:border-black text-[10px] uppercase tracking-wider font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              title="Preencher com leads de teste."
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Simular Leads</span>
            </button>

            {/* CSV export */}
            <button
              onClick={handleExportCSV}
              className="flex-1 sm:flex-none px-3 py-2 bg-[#141414] text-white hover:bg-black text-[10px] uppercase tracking-wider font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Exportar CSV</span>
            </button>

            {/* Wipe database */}
            <button
              onClick={handleDeleteAll}
              className="px-3 py-2 border border-[#141414]/15 hover:border-rose-600 hover:text-rose-600 transition-colors cursor-pointer"
              title="Limpar todos os cadastros"
            >
              <Trash2 className="h-3.5 w-3.5 text-rose-600" />
            </button>
          </div>
        </div>

        {/* Database Grid Container (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#FAF9F6]">
          {filtered.length > 0 ? (
            <div className="border border-[#141414]/10 bg-white overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-neutral-50 text-[#141414]/50 border-b border-[#141414]/10 font-bold uppercase tracking-wider text-[9px]">
                    <th className="p-4">ID Bilhete</th>
                    <th className="p-4">Nome</th>
                    <th className="p-4">Contato / E-mail</th>
                    <th className="p-4">Mapeamento de Carreira</th>
                    <th className="p-4">Rascunho de Ideia</th>
                    <th className="p-4 text-right">Data</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141414]/10">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="p-4 font-mono font-bold text-amber-900">{item.id}</td>
                      <td className="p-4 font-bold text-[#141414]">{item.name}</td>
                      <td className="p-4">
                        <div className="font-sans leading-relaxed">
                          <p className="text-slate-800 font-medium">{item.email}</p>
                          <p className="text-slate-400 text-[10px] mt-0.5">{item.whatsapp}</p>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 border border-[#141414]/10 text-[9px] font-bold text-[#141414]/65 uppercase tracking-wide bg-[#FAF9F6]">
                          {item.experience}
                        </span>
                      </td>
                      <td className="p-4 max-w-xs truncate text-[11px] text-[#141414]/75" title={item.businessIdea}>
                        {item.businessIdea}
                      </td>
                      <td className="p-4 text-right text-slate-400 font-mono text-[10px]">{item.registeredAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center gap-4 bg-white border border-[#141414]/10 border-dashed">
              <div className="space-y-1">
                <p className="font-serif text-sm text-[#141414]">Nenhum lead correspondente encontrado</p>
                <p className="text-xs text-[#141414]/50 max-w-xs mx-auto mt-2 leading-relaxed font-light">Inscreva-se você mesmo na página ou clique em "Simular Leads" para criar dados simulados instantaneamente!</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
