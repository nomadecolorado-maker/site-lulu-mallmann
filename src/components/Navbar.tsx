import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenReserve: (sex?: 'macho' | 'femea') => void;
}

const NAV_LINKS = [
  { label: 'Filhotes', href: '#filhotes' },
  { label: 'Padreadores', href: '#padreadores' },
  { label: 'Sobre Nós', href: '#sobre' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenReserve }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EFE6DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48E3D] rounded-lg py-1"
        >
          <img
            src="/images/logo-canil-lulu.webp"
            alt="Logo Canil S. Mallmann"
            width={48}
            height={48}
            decoding="async"
            className="w-11 h-11 sm:w-12 sm:h-12 object-contain shrink-0 rounded-full"
          />
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#4A2C1A] whitespace-nowrap shrink-0">
            Canil S. Mallmann
          </span>
        </a>

        {/* Zone 2: Center Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-[#4A2C1A]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1.5 relative hover:text-[#4A2C1A] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#C48E3D] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C48E3D] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenReserve()}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#B8822E] hover:bg-[#9E6D22] active:scale-[0.98] text-white font-display font-bold text-sm shadow-md shadow-[#B8822E]/25 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B8822E]"
          >
            Comprar meu Lulu da Pomerânia
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E5D8C8] text-[#4A2C1A] hover:bg-[#FAF6F0] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#EFE6DA] px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Menu mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 rounded-xl text-base font-medium text-[#4A2C1A] hover:bg-[#FAF6F0] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
