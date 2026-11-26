import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BREEDER_DOGS, type BreederDog } from '../data/kennelData';
import { ResilientImage } from './ResilientImage';

function BreederPhotoGallery({ dog }: { dog: BreederDog }) {
  const images = dog.images && dog.images.length > 0 ? dog.images : [dog.image];
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const goToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(images.length - 1, index));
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
    if (index !== activeSlide && index >= 0 && index < images.length) {
      setActiveSlide(index);
    }
  };

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3ECE2]">
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        role="region"
        aria-roledescription="carousel"
        aria-label={`Fotos de ${dog.name}`}
        className="flex h-full overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, index) => (
          <div key={src} className="w-full h-full shrink-0 snap-center">
            <ResilientImage
              src={src}
              alt={`${dog.name} — foto ${index + 1} de ${images.length}`}
              className="w-full h-full object-cover object-center select-none"
              fallbackLabel={`${dog.name} (${dog.role})`}
              width={900}
              height={675}
            />
          </div>
        ))}
      </div>

      <div
        aria-live="polite"
        className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#4A2C1A]/75 text-white text-xs font-semibold tracking-wide backdrop-blur-sm tabular-nums"
      >
        {activeSlide + 1}/{images.length}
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

      {activeSlide < images.length - 1 && (
        <button
          type="button"
          onClick={() => goToSlide(activeSlide + 1)}
          aria-label="Próxima foto"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#4A2C1A] shadow-md flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A2C1A]"
        >
          <ChevronRight className="w-5 h-5 pl-0.5" />
        </button>
      )}

      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#4A2C1A]/45 backdrop-blur-sm"
        role="tablist"
        aria-label={`Selecionar foto de ${dog.name}`}
      >
        {images.map((src, index) => {
          const isActive = index === activeSlide;
          return (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Ver foto ${index + 1} de ${images.length}`}
              onClick={() => goToSlide(index)}
              className={`rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                isActive
                  ? 'w-2.5 h-2.5 bg-white'
                  : 'w-2 h-2 bg-white/55 hover:bg-white/80'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

export function BreedersSection() {

  return (
    <section id="padreadores" className="py-14 sm:py-20 bg-[#FAF6F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="font-display text-xs sm:text-sm font-bold tracking-[0.18em] text-[#A87528] uppercase mb-2.5">
            Genética Selecionada
          </p>
          <h2 className="font-display text-[26px] sm:text-[34px] font-extrabold text-[#4A2C1A] leading-[1.2] tracking-tight text-balance">
            Nossos Papais
            <br className="sm:hidden" /> e Mamães ❤️
          </h2>
          <p className="mt-3 text-base sm:text-[17px] text-[#635147] leading-relaxed">
            Pais escolhidos priorizando saúde, temperamento e características da
            raça.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {BREEDER_DOGS.map((dog) => (
            <article
              key={dog.id}
              className="bg-white rounded-[24px] overflow-hidden shadow-[0_12px_36px_rgba(44,26,16,0.06)] border border-[#EFE6DA] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                {dog.images && dog.images.length > 1 ? (
                  <BreederPhotoGallery dog={dog} />
                ) : (
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3ECE2]">
                    <ResilientImage
                      src={dog.image}
                      alt={`${dog.name} — ${dog.role} Lulu da Pomerânia ${dog.coat}`}
                      className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                      fallbackLabel={`${dog.name} (${dog.role})`}
                      width={900}
                      height={675}
                    />
                  </div>
                )}

                <div className="p-6">
                  <h3 className="font-display text-[22px] sm:text-2xl font-extrabold text-[#4A2C1A] tracking-tight">
                    {dog.name}
                  </h3>

                  <div className="flex items-center gap-2 text-sm font-medium text-[#635147] mt-1.5">
                    <span>{dog.coatLabel || `Pelagem ${dog.coat}`}</span>
                  </div>
                </div>
              </div>

            </article>
          ))}
        </div>
      </div>

    </section>
  );
}
