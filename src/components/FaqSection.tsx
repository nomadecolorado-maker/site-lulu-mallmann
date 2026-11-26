import { useState } from 'react';
import { ChevronDown, PawPrint } from 'lucide-react';
import { FAQ_ITEMS } from '../data/kennelData';

interface FaqSectionProps {
  onOpenReserve: (sex?: 'macho' | 'femea') => void;
}

export function FaqSection({ onOpenReserve: _onOpenReserve }: FaqSectionProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-1': true,
    'faq-2': true,
    'faq-3': true,
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="faq" className="py-14 sm:py-20 bg-white">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="font-display text-[26px] sm:text-[34px] font-extrabold text-[#4A2C1A] leading-[1.2] tracking-tight text-balance">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id]);

            return (
              <div
                key={item.id}
                className="rounded-xl overflow-hidden border border-[#E6D9C8]"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  className="w-full bg-[#F5EDE2] hover:bg-[#EDE1D1] px-5 py-4 flex items-center justify-between gap-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8822E]"
                >
                  <span className="flex items-center gap-3">
                    <PawPrint
                      className="w-4 h-4 text-[#B8822E] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-display font-bold text-base sm:text-[17px] text-[#4A2C1A]">
                      {item.question}
                    </span>
                  </span>

                  <ChevronDown
                    className={`w-5 h-5 text-[#A87528] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`panel-${item.id}`}
                    className="bg-[#FCF9F5] px-6 py-4 text-base sm:text-[17px] text-[#5C4B41] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
