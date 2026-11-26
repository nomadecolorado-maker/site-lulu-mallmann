import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/kennelData';
import { ResilientImage } from './ResilientImage';

interface TestimonialsSectionProps {
  onOpenReserve: (sex?: 'macho' | 'femea') => void;
}

export function TestimonialsSection({
  onOpenReserve: _onOpenReserve,
}: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="depoimentos"
      className="py-14 sm:py-20 bg-gradient-to-br from-[#FAF5EE] via-[#F7F0E6] to-[#F2E8DC]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div>
            <h2 className="font-display text-[26px] sm:text-[34px] font-extrabold text-[#4A2C1A] leading-[1.2] tracking-tight text-balance">
              O Que Dizem Nossos Clientes
            </h2>

            <div className="mt-7 relative">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Depoimento anterior"
                  className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#4A2C1A] border border-[#EAE0D3] flex items-center justify-center shadow-xs transition-colors shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex-1 space-y-3 text-base sm:text-[17px] italic text-[#5C4B41] leading-relaxed min-h-[168px] flex flex-col justify-center">
                  {current.quote.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próximo depoimento"
                  className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#4A2C1A] border border-[#EAE0D3] flex items-center justify-center shadow-xs transition-colors shrink-0 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Client Attribution */}
              <div className="mt-6 flex items-center justify-center gap-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                  <ResilientImage
                    src={current.avatar}
                    alt={`${current.clientName} e ${current.dogName}`}
                    className="w-full h-full object-cover"
                    fallbackLabel={current.clientName}
                    width={160}
                    height={160}
                  />
                </div>
                <div className="text-left leading-tight">
                  <p className="font-display font-bold text-[15px] text-[#4A2C1A]">
                    {current.clientName}
                  </p>
                  <p className="text-[13px] text-[#635147] mt-0.5">
                    {current.dogName} · {current.city}
                  </p>
                </div>
              </div>

              {/* Carousel Dots */}
              <div
                className="mt-5 flex items-center justify-center gap-2"
                role="tablist"
                aria-label="Selecionar depoimento"
              >
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Ver depoimento de ${item.clientName}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-6 bg-[#B8822E]'
                        : 'w-2.5 bg-[#4A2C1A]/20 hover:bg-[#4A2C1A]/45'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
