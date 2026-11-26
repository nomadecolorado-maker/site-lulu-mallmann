import { useRef, useState } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileCheck,
  Heart,
  ImagePlus,
  ShieldCheck,
  ShieldPlus,
  Stethoscope,
} from 'lucide-react';
import { PUPPY_OPTIONS } from '../data/kennelData';
import { ResilientImage } from './ResilientImage';

interface PuppiesSectionProps {
  onOpenReserve: (sex?: 'macho' | 'femea') => void;
}

interface CarouselSlide {
  id: string;
  src?: string;
  alt: string;
  fallback: string;
  placeholderLabel?: string;
}

const MACHO_SLIDES: CarouselSlide[] = [
  {
    id: 'macho-1',
    src: '/assets/aistudio/Filhote_de_Lulu_C_8b77e0a9.webp',
    alt: 'Filhote de Lulu da Pomerânia creme deitado sorrindo na grama',
    fallback: 'Filhote de Lulu da Pomerânia Macho 1',
  },
  {
    id: 'macho-2',
    src: '/assets/aistudio/Filhote_de_Lulu_B_bc971668.webp',
    alt: 'Filhote de Lulu da Pomerânia creme brincando na grama com brinquedo',
    fallback: 'Filhote de Lulu da Pomerânia Macho 2',
  },
  {
    id: 'macho-3',
    src: '/assets/aistudio/Filhote_de_Lulu_A_4fbf40d6.webp',
    alt: 'Filhote de Lulu da Pomerânia branco na palma da mão',
    fallback: 'Filhote de Lulu da Pomerânia Macho 3',
  },
];

const FEMEA_SLIDES: CarouselSlide[] = [
  {
    id: 'femea-1',
    src: '/assets/aistudio/Filhote_de_Lulu_Preto_A_6e6bf117.webp',
    alt: 'Filhote fêmea de Lulu da Pomerânia preta sentada na grama sorrindo',
    fallback: 'Filhote de Lulu da Pomerânia Fêmea 1',
  },
  {
    id: 'femea-2',
    src: '/assets/aistudio/Filhote_de_Lulu_Preto_B_a7d2c719.webp',
    alt: 'Filhote fêmea de Lulu da Pomerânia preta deitada na grama sorrindo',
    fallback: 'Filhote de Lulu da Pomerânia Fêmea 2',
  },
  {
    id: 'femea-3',
    src: '/assets/aistudio/Filhote_de_Lulu_Marron_7e01665a.webp',
    alt: 'Filhote fêmea de Lulu da Pomerânia marrom dormindo na palma da mão',
    fallback: 'Filhote de Lulu da Pomerânia Fêmea 3',
  },
];

const FEATURE_ICONS = [
  Award,
  ShieldPlus,
  ShieldCheck,
  Heart,
  Cpu,
  FileCheck,
  Stethoscope,
];

function InstagramPhotoCarousel({
  slides,
  ariaLabel,
}: {
  slides: CarouselSlide[];
  ariaLabel: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const goToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    const track = trackRef.current;
    if (track) {
      track.scrollTo({
        left: clamped * track.clientWidth,
        behavior: 'smooth',
      });
    }
    setActiveSlide(clamped);
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== activeSlide && index >= 0 && index < slides.length) {
      setActiveSlide(index);
    }
  };

  return (
    <div className="mb-6">
      <div className="relative rounded-[24px] overflow-hidden shadow-[0_14px_45px_rgba(44,26,16,0.08)] border border-[#EFE6DA] bg-[#F5EFE6]">
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          role="region"
          aria-roledescription="carousel"
          aria-label={ariaLabel}
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="w-full shrink-0 snap-center aspect-[4/3]"
            >
              {slide.src ? (
                <ResilientImage
                  src={slide.src}
                  alt={slide.alt}
                  className="w-full h-full object-cover object-center select-none"
                  fallbackLabel={slide.fallback}
                  width={900}
                  height={675}
                />
              ) : (
                <div
                  role="img"
                  aria-label={slide.alt}
                  className="w-full h-full p-5 bg-[#F6F9F8] flex items-center justify-center"
                >
                  <div className="w-full h-full rounded-[18px] border-2 border-dashed border-[#8FA87D]/50 bg-white/75 flex flex-col items-center justify-center gap-2.5 px-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#EBF2EE] flex items-center justify-center text-[#5C7355]">
                      <ImagePlus className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <p className="font-display font-bold text-sm sm:text-base text-[#4A2C1A]">
                      {slide.placeholderLabel || 'Espaço para mais uma foto'}
                    </p>
                    <p className="text-xs text-[#5E5148]">
                      Foto {index + 1} de {slides.length}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div
          aria-live="polite"
          className="pointer-events-none absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-[#4A2C1A]/75 text-white text-xs font-semibold tracking-wide backdrop-blur-sm tabular-nums"
        >
          {activeSlide + 1}/{slides.length}
        </div>

        {activeSlide > 0 && (
          <button
            type="button"
            onClick={() => goToSlide(activeSlide - 1)}
            aria-label="Foto anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#4A2C1A] shadow-md flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A2C1A]"
          >
            <ChevronLeft className="w-5 h-5 pr-0.5" />
          </button>
        )}

        {activeSlide < slides.length - 1 && (
          <button
            type="button"
            onClick={() => goToSlide(activeSlide + 1)}
            aria-label="Próxima foto"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#4A2C1A] shadow-md flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A2C1A]"
          >
            <ChevronRight className="w-5 h-5 pl-0.5" />
          </button>
        )}
      </div>

      <div
        className="flex items-center justify-center gap-1.5 mt-3.5"
        role="tablist"
        aria-label="Selecionar foto do carrossel"
      >
        {slides.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Ver foto ${index + 1} de ${slides.length}`}
              onClick={() => goToSlide(index)}
              className={`rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8822E] ${
                isActive
                  ? 'w-2.5 h-2.5 bg-[#B8822E]'
                  : 'w-2 h-2 bg-[#D9CBB9] hover:bg-[#B8822E]/60'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

export function PuppiesSection({ onOpenReserve: _onOpenReserve }: PuppiesSectionProps) {
  return (
    <section id="filhotes" className="py-14 sm:py-20 bg-white">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <p className="font-display text-xs sm:text-sm font-bold tracking-[0.18em] text-[#A87528] uppercase mb-2.5">
            Nossos Filhotes
          </p>
          <h2 className="font-display text-[26px] sm:text-[34px] font-extrabold text-[#4A2C1A] leading-[1.2] tracking-tight text-balance">
            Escolha o Seu Melhor Amigo
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 items-start">
          {PUPPY_OPTIONS.slice(0, 1).flatMap((option) =>
            [option.id, `${option.id}-duplicado`].map((cardKey, cardIndex) => {
              const isFemaleCard = cardIndex === 1;
              const slides = isFemaleCard ? FEMEA_SLIDES : MACHO_SLIDES;
              const cardTitle = isFemaleCard ? 'Filhotes Fêmeas' : option.title;

              return (
                <div key={cardKey} className="flex flex-col">
                  <InstagramPhotoCarousel
                    slides={slides}
                    ariaLabel={`Galeria de ${cardTitle}`}
                  />

                  <div className="bg-white rounded-[28px] p-8 sm:p-10 shadow-[0_14px_45px_rgba(44,26,16,0.06)] border border-[#EFE6DA] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1">
                    <div>
                      <div className="text-left pb-6 border-b border-[#EFE6DA]">
                        <h3 className="font-display text-[22px] sm:text-2xl font-extrabold text-[#4A2C1A] tracking-tight">
                          {cardTitle}
                        </h3>
                        <p className="text-sm font-medium text-[#8C7A6E] line-through mt-1 tabular-nums">
                          {isFemaleCard ? 'De R$ 3.200' : option.oldPrice}
                        </p>

                        <div className="mt-3 flex items-baseline justify-start gap-2 tabular-nums">
                          <span className="font-display text-[26px] sm:text-[28px] font-extrabold text-[#178E4C] leading-none">
                            <span className="text-[18px] sm:text-[20px] font-bold">
                              R$
                            </span>{' '}
                            {isFemaleCard ? '2.200' : option.currentPrice}
                          </span>
                          <span className="text-sm font-normal text-[#635147]">
                            a partir de
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm font-normal text-[#635147]">
                          {option.installmentText}
                        </p>
                      </div>

                      <div className="mt-6">
                        <p className="font-display text-base sm:text-[17px] font-bold text-[#4A2C1A] mb-4">
                          Filhotes entregues com:
                        </p>
                        <ul
                          className="space-y-3.5"
                          aria-label={`Incluso para ${cardTitle}`}
                        >
                          {option.features.map((item, featureIndex) => {
                            const FeatureIcon =
                              FEATURE_ICONS[featureIndex] ?? ShieldCheck;
                            return (
                              <li
                                key={item}
                                className="flex items-start gap-3 text-base sm:text-[17px] text-[#635147]"
                              >
                                <FeatureIcon
                                  className="w-[18px] h-[18px] text-[#B8822E] shrink-0 mt-0.5 stroke-[1.9]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
