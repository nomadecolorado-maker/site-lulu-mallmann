import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { getWhatsAppUrl, PHONE_DISPLAY } from '../data/kennelData';

interface WhatsAppModalProps {
  isOpen: boolean;
  initialSex?: 'macho' | 'femea';
  onClose: () => void;
}

const COAT_OPTIONS = [
  'Branco / Creme',
  'Laranja Sólido',
  'Preto / Preto M.B.',
  'Chocolate',
  'Particolor',
  'Blue Merle',
  'Sem preferência',
];

export function WhatsAppModal({
  isOpen,
  initialSex,
  onClose,
}: WhatsAppModalProps) {
  const [sex, setSex] = useState<'macho' | 'femea' | 'indiferente'>(
    initialSex || 'indiferente'
  );
  const [coat, setCoat] = useState('Branco / Creme');
  const [visitorName, setVisitorName] = useState('');
  const [city, setCity] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSex(initialSex || 'indiferente');
      setCopied(false);
    }
  }, [isOpen, initialSex]);

  if (!isOpen) return null;

  const sexText =
    sex === 'macho'
      ? 'Macho (a partir de R$ 1.980)'
      : sex === 'femea'
      ? 'Fêmea (a partir de R$ 2.200)'
      : 'Macho ou Fêmea';

  const message = [
    `Olá, equipe do Canil S. Mallmann!${visitorName.trim() ? ` Meu nome é ${visitorName.trim()}.` : ''}`,
    `Tenho interesse em um filhote de Lulu da Pomerânia:`,
    `• Preferência: ${sexText}`,
    `• Pelagem: ${coat}`,
    city.trim() ? `• Cidade/UF: ${city.trim()}` : '',
    `Gostaria de ver os filhotes disponíveis e condições de reserva.`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = getWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100000] bg-[#4A2C1A]/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[28px] max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#EFE6DA]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-xs font-bold tracking-[0.16em] text-[#A87528] uppercase">
              Atendimento Direto
            </p>
            <h3
              id="whatsapp-modal-title"
              className="font-display text-2xl font-extrabold text-[#4A2C1A] mt-1"
            >
              Reserve seu Lulu da Pomerânia
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de contato"
            className="w-10 h-10 rounded-full bg-[#FAF6F0] hover:bg-[#EFE6DA] text-[#4A2C1A] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-2 text-sm text-[#635147]">
          Personalize sua mensagem para receber fotos, vídeos em tempo real e os
          laudos genéticos da ninhada disponível.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#4A2C1A] mb-2">
              Sexo de preferência
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'macho', label: 'Macho' },
                { id: 'femea', label: 'Fêmea' },
                { id: 'indiferente', label: 'Ver ambos' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setSex(opt.id as 'macho' | 'femea' | 'indiferente')
                  }
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    sex === opt.id
                      ? 'bg-[#F5EDE2] border-[#B8822E] text-[#4A2C1A]'
                      : 'bg-white border-[#E5D8C8] text-[#635147] hover:border-[#C48E3D]/60'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="coat-select"
              className="block text-xs font-bold text-[#4A2C1A] mb-1.5"
            >
              Pelagem desejada
            </label>
            <select
              id="coat-select"
              value={coat}
              onChange={(e) => setCoat(e.target.value)}
              className="w-full rounded-xl border border-[#E5D8C8] bg-white px-3.5 py-2.5 text-sm text-[#4A2C1A] focus:outline-none focus:ring-2 focus:ring-[#C48E3D]"
            >
              {COAT_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="visitor-name"
                className="block text-xs font-bold text-[#4A2C1A] mb-1.5"
              >
                Seu nome (opcional)
              </label>
              <input
                id="visitor-name"
                type="text"
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                placeholder="Ex: Ana Paula"
                className="w-full rounded-xl border border-[#E5D8C8] px-3.5 py-2.5 text-sm text-[#4A2C1A] placeholder:text-[#A39386] focus:outline-none focus:ring-2 focus:ring-[#C48E3D]"
              />
            </div>
            <div>
              <label
                htmlFor="visitor-city"
                className="block text-xs font-bold text-[#4A2C1A] mb-1.5"
              >
                Cidade / UF
              </label>
              <input
                id="visitor-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ex: Curitiba/PR"
                className="w-full rounded-xl border border-[#E5D8C8] px-3.5 py-2.5 text-sm text-[#4A2C1A] placeholder:text-[#A39386] focus:outline-none focus:ring-2 focus:ring-[#C48E3D]"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-6 rounded-full bg-[#1EA85B] hover:bg-[#178E4C] text-white font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg shadow-[#1EA85B]/25 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Iniciar conversa no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full py-2.5 px-4 rounded-full bg-[#FAF6F0] hover:bg-[#EFE6DA] text-[#4A2C1A] font-medium text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#22A05B]" />
                <span>Mensagem copiada! WhatsApp: {PHONE_DISPLAY}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#5E5148]" />
                <span>Copiar mensagem ({PHONE_DISPLAY})</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
