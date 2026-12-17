import { useState } from 'react';
import { Instagram, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import {
  COMPANY_ADDRESS,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  LANDLINE_NUMBER_DISPLAY,
  SKALE_INSTAGRAM_URL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
  trackWhatsAppClick,
} from '../constants/irrifer';
import { IrriferLogo } from './BrandLogos';

export function FooterAndFloating() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      {/* SEÇÃO 12 — RODAPÉ */}
      <footer className="bg-[#17191B] text-white pt-16 pb-20 sm:pb-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <IrriferLogo variant="light-text" />
              <p className="text-sm text-white/70 leading-relaxed max-w-sm pt-2">
                IRRIFER – Sistemas de Irrigação. Projetos, peças, equipamentos e serviços para irrigação agrícola em Rio Verde e Goiás.
              </p>
              <div className="pt-2">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram oficial da IRRIFER"
                  className="inline-flex items-center gap-2 text-xs font-display font-semibold tracking-wider uppercase text-white/80 hover:text-[#C46535] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#C46535]" />
                  <span>@irrifer.rv</span>
                </a>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-xs font-bold tracking-[0.16em] uppercase text-white/50 mb-4">
                Navegação
              </h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#inicio" className="hover:text-white transition-colors">
                    Início
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="hover:text-white transition-colors">
                    A IRRIFER
                  </a>
                </li>
                <li>
                  <a href="#solucoes" className="hover:text-white transition-colors">
                    Soluções
                  </a>
                </li>
                <li>
                  <a href="#pecas" className="hover:text-white transition-colors">
                    Peças
                  </a>
                </li>
                <li>
                  <a href="#manutencao" className="hover:text-white transition-colors">
                    Manutenção
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    Perguntas Frequentes
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display text-xs font-bold tracking-[0.16em] uppercase text-white/50 mb-4">
                Atendimento
              </h3>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="block text-[0.7rem] uppercase tracking-wider text-white/50 mb-0.5">
                    WhatsApp Oficial
                  </span>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('footer_whatsapp_number')}
                    className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#C46535] transition-colors tabular-nums"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C46535]" />
                    <span>{WHATSAPP_NUMBER_DISPLAY}</span>
                  </a>
                </div>

                <div>
                  <span className="block text-[0.7rem] uppercase tracking-wider text-white/50 mb-0.5">
                    Telefone Fixo
                  </span>
                  <a
                    href="tel:+556432126270"
                    className="inline-flex items-center gap-2 text-white/85 hover:text-white transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#305537]" />
                    <span>{LANDLINE_NUMBER_DISPLAY}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Address Column */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display text-xs font-bold tracking-[0.16em] uppercase text-white/50 mb-4">
                Endereço
              </h3>
              <address className="not-italic text-sm text-white/80 leading-relaxed space-y-0.5">
                <p>{COMPANY_ADDRESS.street}</p>
                <p>{COMPANY_ADDRESS.neighborhood}</p>
                <p>{COMPANY_ADDRESS.cityState}</p>
                <p className="tabular-nums text-white/60">{COMPANY_ADDRESS.cep}</p>
              </address>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-display font-bold tracking-wider uppercase text-[#C46535] hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>Abrir no Google Maps</span>
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>
              © {new Date().getFullYear()} IRRIFER – Sistemas de Irrigação. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Localização
              </a>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Política de Privacidade
              </button>
            </div>
          </div>

          {/* Linha de Destaque — Skale Marketing */}
          <a
            href={SKALE_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Gestão de tráfego pago e marketing pela Skale Marketing — acessar Instagram @skale.business"
            className="group mt-8 rounded-lg bg-[#101214] border border-white/12 hover:border-[#C46535]/60 hover:bg-[#14171A] px-6 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row items-center justify-between gap-6 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46535]"
          >
            <div className="text-center sm:text-left">
              <p className="text-[0.68rem] font-display font-bold tracking-[0.18em] uppercase text-[#C46535] mb-1.5">
                Performance &amp; Posicionamento Digital
              </p>
              <p className="font-display text-base sm:text-lg font-semibold text-white tracking-tight">
                Gestão de tráfego pago e marketing pela{' '}
                <span className="font-bold text-white">Skale Marketing</span>
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs text-white/60 group-hover:text-white/90 transition-colors mt-1.5">
                <Instagram className="w-3.5 h-3.5 text-[#C46535]" />
                <span>@skale.business</span>
              </span>
            </div>

            <div className="shrink-0 flex items-center justify-center">
              <img
                src="/assets/aistudio/logomarca_skale_ef9afbc7.png"
                alt="Skale Marketing"
                className="h-24 sm:h-28 w-auto object-contain -my-5 sm:-my-6 select-none transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </div>
          </a>
        </div>
      </footer>

      {/* Discreet Professional Floating WhatsApp Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a IRRIFER pelo WhatsApp"
        onClick={() => trackWhatsAppClick('floating_whatsapp_button')}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#305537] hover:bg-[#234029] text-white border border-white/20 shadow-lg transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46535]"
      >
        <MessageCircle className="w-5 h-5 text-[#C46535] shrink-0" />
        <span className="hidden sm:inline font-display text-xs font-bold tracking-wider uppercase whitespace-nowrap">
          WhatsApp
        </span>
      </a>

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17191B]/75 backdrop-blur-sm"
        >
          <div className="bg-white text-[#17191B] max-w-lg w-full rounded-lg border border-[#E7E7E7] shadow-2xl p-6 sm:p-8 relative">
            <button
              type="button"
              aria-label="Fechar política de privacidade"
              onClick={() => setPrivacyOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-md flex items-center justify-center text-[#535353] hover:bg-[#E7E7E7]/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 id="privacy-modal-title" className="font-display text-xl font-bold text-[#17191B] mb-4">
              Política de Privacidade
            </h3>
            <div className="space-y-3 text-sm text-[#535353] leading-relaxed">
              <p>
                A <strong>IRRIFER – Sistemas de Irrigação</strong> valoriza a privacidade e a transparência no atendimento aos visitantes deste site.
              </p>
              <p>
                Este site institucional direciona os contatos comerciais voluntários para o canal oficial de atendimento via WhatsApp <strong>{WHATSAPP_NUMBER_DISPLAY}</strong> e pode utilizar ferramentas padrão de mensuração de tráfego e conversão (como Google Analytics e Google Ads) para aprimorar a experiência de navegação.
              </p>
              <p>
                Para dúvidas sobre tratamento de dados ou atendimento institucional, entre em contato pelo telefone <strong>{LANDLINE_NUMBER_DISPLAY}</strong> ou presencialmente em nossa sede: {COMPANY_ADDRESS.street}, {COMPANY_ADDRESS.neighborhood}, {COMPANY_ADDRESS.cityState}.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E7E7E7] flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-5 py-2.5 text-xs font-display font-bold tracking-wider uppercase text-white bg-[#305537] hover:bg-[#234029] rounded-md transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
