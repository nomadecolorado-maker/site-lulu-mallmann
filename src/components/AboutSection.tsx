import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onOpenReserve: (sex?: 'macho' | 'femea') => void;
}

export function AboutSection({ onOpenReserve: _onOpenReserve }: AboutSectionProps) {
  return (
    <section id="sobre" className="py-14 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-5 text-center">
          <div className="max-w-[480px] mx-auto rounded-[24px] overflow-hidden shadow-[0_14px_45px_rgba(44,26,16,0.09)] border border-[#EFE6DA] bg-[#F5EFE6] aspect-[4/3] mb-6">
            <ResilientImage
              src="/images/dra-carla-lulu-cacau.webp"
              alt="Dra. Carla Mallmann, médica-veterinária responsável pelo Canil S. Mallmann, segurando um filhote de Lulu da Pomerânia"
              className="w-full h-full object-cover object-top"
              fallbackLabel="Dra. Carla Mallmann — Médica-Veterinária"
              width={960}
              height={720}
            />
          </div>

          <h2 className="font-display text-[26px] sm:text-[34px] font-extrabold text-[#4A2C1A] leading-[1.2] tracking-tight text-balance">
            Dra. Carla Mallmann{' '}
            <span className="block text-[17px] sm:text-[20px] font-bold text-[#A87528] mt-1">
              Médica Veterinária
            </span>
          </h2>

          <div className="max-w-2xl mx-auto space-y-4 text-base sm:text-[17px] text-[#635147] leading-relaxed">
            <p>
              O Canil S. Mallmann é de propriedade da médica-veterinária Carla
              Mallmann. O que começou com uma paixão pela raça Lulu da Pomerânia
              (Spitz Alemão) se transformou em mais de 7 anos de dedicação à
              criação.
            </p>
            <p>
              Aqui, cada filhote recebe atenção e cuidados especiais, desde os
              primeiros dias de vida até a chegada à sua nova família.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
