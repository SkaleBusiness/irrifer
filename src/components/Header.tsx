import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IrriferLogo } from './BrandLogos';
import { WHATSAPP_URL, trackWhatsAppClick } from '../constants/irrifer';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'A IRRIFER', href: '#sobre' },
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Peças', href: '#pecas' },
  { label: 'Contato', href: '#contato' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E7E7E7] shadow-sm py-3'
          : 'bg-gradient-to-b from-[#17191B]/70 to-transparent py-4 lg:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#inicio"
          aria-label="IRRIFER – Sistemas de Irrigação, voltar ao início"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46535] rounded"
        >
          <IrriferLogo variant={scrolled ? 'dark-text' : 'light-text'} compact={scrolled} />
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#C46535] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46535] rounded ${
                scrolled
                  ? 'text-[#535353] hover:text-[#305537]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Commercial CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('header_solicitar_orcamento')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-display font-bold tracking-wider uppercase text-white bg-[#C46535] hover:bg-[#AB5326] rounded-md shadow-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C46535]"
          >
            Solicitar Orçamento
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46535] ${
              scrolled
                ? 'text-[#17191B] hover:bg-[#E7E7E7]/60'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-[#17191B] text-white z-40 flex flex-col justify-between p-6 overflow-y-auto border-t border-white/10">
          <nav aria-label="Menu mobile" className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-4 text-lg font-display font-semibold text-white/95 hover:text-[#C46535] transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-white/30 text-sm">→</span>
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/15 space-y-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick('mobile_drawer_solicitar_orcamento');
                setMobileMenuOpen(false);
              }}
              className="w-full inline-flex items-center justify-center px-6 py-4 text-sm font-display font-bold tracking-wider uppercase text-white bg-[#C46535] hover:bg-[#AB5326] rounded-md transition-colors"
            >
              Solicitar Orçamento
            </a>
            <p className="text-xs text-white/60 text-center">
              Rio Verde – GO · Atendimento via WhatsApp (64) 9955-6053
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
