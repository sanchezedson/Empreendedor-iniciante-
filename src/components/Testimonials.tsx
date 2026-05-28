import React, { useState } from "react";
import { TESTIMONIALS } from "../data";
import { Star, MessageSquareQuote, CheckCircle } from "lucide-react";

export default function Testimonials() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Group all unique tags from testimonials
  const allTags = Array.from(
    new Set(TESTIMONIALS.flatMap((t) => t.tags))
  );

  const filteredTestimonials = selectedTag
    ? TESTIMONIALS.filter((t) => t.tags.includes(selectedTag))
    : TESTIMONIALS;

  return (
    <section id="depoimentos" className="py-24 md:py-32 bg-white overflow-hidden relative border-b border-[#141414]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-left max-w-2xl mb-16">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-900 border-b border-amber-900/10 pb-1">RESULTADOS QUE INSPIRAM</p>
          <h2 className="font-serif font-light text-3xl sm:text-4xl lg:text-5xl text-[#141414] tracking-tight leading-tight mt-5">
            De ideias rabiscadas a <span className="font-serif italic font-normal text-amber-900">primeiras vendas reais.</span>
          </h2>
          <p className="mt-4 text-[#141414]/75 font-sans text-sm sm:text-base font-light leading-relaxed">
            Conheça as histórias reais de pessoas normais que superaram a barreira do medo do fracasso e abriram suas microempresas lucrativas em tempo recorde.
          </p>
        </div>

        {/* Tag Filters for added client interactivity */}
        <div className="flex flex-wrap justify-start gap-2 mb-12">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-4 py-1.5 text-[9px] font-bold uppercase tracking-widest cursor-pointer transition-all ${
              selectedTag === null
                ? "bg-[#141414] text-white border border-[#141414]"
                : "bg-white text-[#141414] border border-[#141414]/15 hover:border-[#141414]"
            }`}
          >
            Todos ({TESTIMONIALS.length})
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-1.5 text-[9px] font-bold uppercase tracking-widest cursor-pointer transition-all ${
                selectedTag === tag
                  ? "bg-[#141414] text-white border border-[#141414]"
                  : "bg-white text-[#141414] border border-[#141414]/15 hover:border-[#141414]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-[#FAF9F6] border border-[#141414]/15 p-6 sm:p-8 flex flex-col justify-between relative group shadow-sm hover:border-[#141414] transition-colors"
            >
              <div>
                {/* Visual Stars */}
                <div className="flex gap-1 mb-5 text-amber-900 font-mono text-[10px]">
                  <span>[ ★★★★★ ]</span>
                </div>

                <p className="font-serif text-sm text-[#141414]/85 italic leading-relaxed mb-8">
                  "{item.quote}"
                </p>
              </div>

              {/* Student Footer Profile */}
              <div className="border-t border-[#141414]/10 pt-5 mt-4 flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-none object-cover border border-[#141414]/15 shrink-0 grayscale group-hover:grayscale-0 transition-all"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left font-sans">
                  <h4 className="font-bold text-xs text-[#141414] flex items-center gap-1.5">
                    <span>{item.name}</span>
                    <span className="text-[8px] font-mono tracking-widest text-emerald-950 font-normal">[✓ VERIFICADO]</span>
                  </h4>
                  <p className="text-[10px] text-[#141414]/65 font-medium leading-none mt-1">
                    {item.role}
                  </p>
                  
                  {/* Internal tag loop */}
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[8px] bg-white border border-[#141414]/10 font-bold px-1.5 py-0.5 text-amber-900 uppercase tracking-wider"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
