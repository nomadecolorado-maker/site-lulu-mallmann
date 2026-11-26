import {
  Award,
  FileCheck2,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { DIFFERENTIALS } from '../data/kennelData';

interface DifferentialsSectionProps {
  onOpenReserve: (sex?: 'macho' | 'femea') => void;
}

const ICON_MAP = {
  saude: HeartPulse,
  veterinario: Stethoscope,
  contrato: FileCheck2,
  vacinados: ShieldCheck,
  pedigree: Award,
} as const;

export function DifferentialsSection({
  onOpenReserve,
}: DifferentialsSectionProps) {
  return (
    <section id="diferenciais" className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="font-display text-xs sm:text-sm font-bold tracking-[0.18em] text-[#F7A928] uppercase mb-2.5">
            Diferenciais
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#2B1D14] tracking-tight text-balance">
            Nós Oferecemos o Melhor Da Raça
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {DIFFERENTIALS.map((item) => {
            const IconComponent =
              ICON_MAP[item.id as keyof typeof ICON_MAP] || ShieldCheck;

            return (
              <div
                key={item.id}
                className="bg-white rounded-[24px] p-6 sm:p-7 text-center shadow-[0_10px_35px_rgba(43,29,20,0.05)] border border-slate-100 flex flex-col items-center transition-transform duration-200 hover:-translate-y-1"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-5 shrink-0"
                  style={{ backgroundColor: item.bgTint, color: item.iconColor }}
                  aria-hidden="true"
                >
                  <IconComponent className="w-9 h-9 stroke-[1.75]" />
                </div>

                <h3 className="font-display text-lg font-extrabold text-[#2B1D14] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#5E5148] leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => onOpenReserve()}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#F7A928] hover:bg-[#E59819] active:scale-[0.98] text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-[#F7A928]/25 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F7A928]"
          >
            Comprar Filhote de Lulu da Pomerânia
          </button>
        </div>
      </div>
    </section>
  );
}
