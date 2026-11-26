import { LOCATION_DISPLAY } from '../data/kennelData';

interface FooterProps {
  onOpenReserve: (sex?: 'macho' | 'femea') => void;
}

export function Footer({ onOpenReserve: _onOpenReserve }: FooterProps) {
  return (
    <footer className="bg-[#4A2C1A] text-white pt-14 pb-24 sm:pt-16 sm:pb-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <a
            href="#inicio"
            className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48E3D] rounded-lg"
          >
            <span className="font-display text-[22px] sm:text-2xl font-extrabold tracking-tight text-[#FAF6F0]">
              Canil S. Mallmann
            </span>
          </a>

          <p className="text-[15px] text-[#E6D7C3] mt-2.5">
            {LOCATION_DISPLAY}
          </p>

          <a
            href="https://www.instagram.com/lulu.e.border.sp/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram do Canil S. Mallmann (@lulu.e.border.sp)"
            className="mt-6 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#FAF6F0] text-[#4A2C1A] hover:bg-[#EFE4D4] text-sm font-display font-bold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#4A2C1A] focus-visible:ring-[#C48E3D]"
          >
            <svg
              className="w-4 h-4 fill-current shrink-0 text-[#B8822E]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
            </svg>
            <span>@lulu.e.border.sp</span>
          </a>
        </div>

        <div className="mt-10 pt-6 border-t border-[#C48E3D]/25 text-center text-[13px] sm:text-sm text-[#D6C5B0]">
          Copyright © 2026 Canil S. Mallmann · Todos os Direitos Reservados
        </div>
      </div>
    </footer>
  );
}
