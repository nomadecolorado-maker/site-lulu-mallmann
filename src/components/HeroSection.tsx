import { getWhatsAppUrl } from '../data/kennelData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenReserve: (sex?: 'macho' | 'femea') => void;
}

export function HeroSection({ onOpenReserve: _onOpenReserve }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#FAF6F0] pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      {/* Subtle Decorative Background Shapes (matching reference aesthetic) */}
      <svg
        className="pointer-events-none absolute top-10 left-8 w-16 h-16 text-white/90"
        viewBox="0 0 64 64"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="4" />
        <circle cx="32" cy="14" r="4" />
        <circle cx="44" cy="20" r="4" />
        <circle cx="26" cy="30" r="3" />
        <circle cx="38" cy="30" r="3" />
      </svg>

      <svg
        className="pointer-events-none absolute top-28 left-[52%] w-12 h-12 text-[#C48E3D]/45 hidden md:block -rotate-12"
        viewBox="0 0 64 64"
        fill="currentColor"
        aria-hidden="true"
      >
        <ellipse cx="32" cy="40" rx="12" ry="10" />
        <circle cx="17" cy="27" r="5" />
        <circle cx="27" cy="20" r="5" />
        <circle cx="39" cy="20" r="5" />
        <circle cx="48" cy="27" r="5" />
      </svg>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-display font-extrabold text-[#4A2C1A] text-[clamp(2.45rem,4.3vw,3.85rem)] leading-[1.08] tracking-tight text-balance">
              Filhotes de Lulu da Pomerânia
            </h1>

            <p className="text-base sm:text-lg text-[#635147] leading-relaxed max-w-xl">
              <span className="font-semibold text-[#4A2C1A] underline decoration-[#DFCBB2] decoration-2 underline-offset-4">
                Criados com amor!
              </span>{' '}
              Essa é a nossa especialidade. Leve para casa um{' '}
              <span className="font-semibold text-[#4A2C1A] underline decoration-[#DFCBB2] decoration-2 underline-offset-4">
                filhote saudável
              </span>{' '}
              e cheio de amor pra dar. 🥰
            </p>


            <div className="pt-2">
              <a
                id="hero-whatsapp-cta"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto sm:min-w-[320px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:px-8 sm:py-3.5 rounded-full bg-[#1EA85B] hover:bg-[#17914D] active:scale-[0.98] text-white font-display font-bold text-[15px] sm:text-base shadow-[0_12px_30px_rgba(30,168,91,0.42)] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1EA85B]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
                <span>Atendimento pelo WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Arch Image + Caption */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px]">
              {/* Decorative striped circle behind top-right */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-2 -right-6 w-32 h-32 rounded-full opacity-55"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, transparent, transparent 7px, #ffffff 7px, #ffffff 12px)',
                }}
              />

              {/* Square Frame matching 1:1 photo */}
              <div className="relative mx-auto w-full max-w-[380px] sm:max-w-[430px] aspect-square rounded-[28px] bg-[#E5D7C5] overflow-hidden shadow-[0_24px_60px_rgba(44,26,16,0.12)] border-4 border-white">
                <ResilientImage
                  src="/images/hero-lulu-bokeh.webp"
                  alt="Dra. Carla Mallmann e Luiza sorrindo no gramado segurando dois Lulus da Pomerânia brancos"
                  className="w-full h-full object-cover object-[46%_50%] scale-[1.15] origin-top"
                  fallbackLabel="Filhotes de Lulu da Pomerânia — Canil S. Mallmann"
                  priority
                  width={860}
                  height={860}
                />
              </div>

              <p className="mt-4 mx-auto text-center text-[14.5px] sm:text-[15px] text-[#635147] leading-relaxed max-w-[380px] sm:max-w-[430px]">
                Tire suas dúvidas pelo WhatsApp direto com a Dra. Carla
                Mallmann, médica veterinária.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
