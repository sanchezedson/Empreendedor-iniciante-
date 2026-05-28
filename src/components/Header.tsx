import React, { useState, useEffect } from "react";
import { Rocket, Menu, X, ShieldCheck, Users } from "lucide-react";

interface HeaderProps {
  onOpenLeads: () => void;
  leadsCount: number;
}

export default function Header({ onOpenLeads, leadsCount }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "O Curso", href: "#sobre" },
    { label: "Programa", href: "#programa" },
    { label: "Autoavaliação", href: "#quiz" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Perguntas Frequentes", href: "#faq" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#141414]/10 py-4 shadow-sm"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <a href="#" className="flex flex-col text-left group">
              <span className="font-display font-black text-xl tracking-tighter uppercase text-[#141414] group-hover:opacity-85 transition-opacity">
                INICIAR<span className="font-light tracking-widest">.hub</span>
              </span>
              <span className="text-[8px] tracking-[0.3em] uppercase text-[#141414] opacity-60 -mt-1 font-sans">
                Formação de Empreendedores
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#141414] opacity-50 hover:opacity-100 hover:border-b hover:border-[#141414] pb-1 transition-all"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {/* Lead Viewer Access Button */}
              <button
                onClick={onOpenLeads}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-[#141414]/10 hover:border-[#141414] text-[#141414]/70 hover:text-[#141414] text-[10px] font-bold uppercase tracking-wider bg-transparent transition-all cursor-pointer"
                title="Ver interessados cadastrados (Simulação de Dashboard)"
              >
                <Users className="h-3.5 w-3.5 text-black" />
                <span>Leads ({leadsCount})</span>
              </button>

              <a
                href="#inscricao"
                onClick={(e) => handleLinkClick(e, "#inscricao")}
                className="px-6 py-2.5 bg-[#141414] hover:bg-black text-[#FAF9F6] text-[10px] uppercase tracking-widest font-bold hover:opacity-90 active:scale-95 transition-all text-center"
              >
                Matrícula Grátis
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onOpenLeads}
              className="flex items-center gap-1 p-2 border border-[#141414]/10 text-[#141414] text-xs bg-white/50"
            >
              <Users className="h-4 w-4 text-[#141414]" />
              <span className="font-semibold">{leadsCount}</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[#141414] hover:opacity-75 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#FAF9F6]/95 backdrop-blur-lg border-b border-[#141414]/10 px-4 pt-4 pb-6 space-y-4">
          <div className="flex flex-col gap-3">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="block text-xs uppercase font-bold tracking-wider text-[#141414] opacity-75 hover:opacity-100 py-2 border-b border-[#141414]/5"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenLeads();
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 border border-[#141414]/20 text-[#141414] text-xs font-bold uppercase tracking-wider bg-white"
            >
              <Users className="h-4 w-4 text-black" />
              <span>Ver Leads Cadastrados ({leadsCount})</span>
            </button>
            <a
              href="#inscricao"
              onClick={(e) => handleLinkClick(e, "#inscricao")}
              className="w-full text-center px-5 py-3 bg-[#141414] text-white text-xs uppercase tracking-widest font-bold hover:bg-black transition-all"
            >
              Inscrever-se na Lista
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
