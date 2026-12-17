import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { IMAGES, WHATSAPP_URL, trackWhatsAppClick } from '../constants/irrifer';
import { ResilientImage } from './ResilientImage';

const BOTTOM_INDICATORS = [
  {
    code: '01',
    label: 'PROJETOS DE IRRIGAÇÃO',
    detail: 'Dimensionamento conforme a propriedade rural',
  },
  {
    code: '02',
    label: 'PEÇAS E MANUTENÇÃO',
    detail: 'Reposição de componentes e suporte técnico',
  },
  {
    code: '03',
    label: 'ATENDIMENTO NACIONAL',
    detail: 'Sede em Rio Verde – GO para todo o Brasil',
  },
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-between bg-[#17191B] text-white overflow-hidden"
    >
      {/* Full-Bleed Center Pivot Photography */}
      <div className="absolute inset-0 z-0">
        <ResilientImage
          src={IMAGES.heroPivot}
          alt="Lavoura irrigada por pivô central em operação no estado de Goiás"
          loading="eager"
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
        />
        {/* Institutional Green + Deep Graphite Cinematic Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(23, 25, 27, 0.88) 0%, rgba(48, 85, 55, 0.72) 52%, rgba(23, 25, 27, 0.58) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background: 'linear-gradient(to top, rgba(23, 25, 27, 0.92), transparent)',
          }}
        />
      </div>

      {/* Subtle Pivot Arcs Architectural Geometry */}
      <svg
        viewBox="0 0 800 800"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -right-40 -top-40 w-[680px] h-[680px] opacity-[0.12] z-0"
      >
        <circle cx="400" cy="400" r="180" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="6 6" />
        <circle cx="400" cy="400" r="280" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="400" cy="400" r="380" stroke="#C46535" strokeWidth="1.2" />
      </svg>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 sm:pt-36 lg:pt-44 lg:pb-16 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-display font-semibold tracking-[0.18em] uppercase text-[#E7E7E7]/90 mb-5 flex items-center gap-3">
            <span className="inline-block w-8 h-[2px] bg-[#C46535]" aria-hidden="true" />
            <span>IRRIFER – Sistemas de Irrigação · Rio Verde, GO</span>
          </p>

          <h1
            className="font-display font-bold tracking-tight text-white leading-[1.08] mb-6"
            style={{
              fontSize: 'clamp(2.15rem, 4.3vw, 3.85rem)',
              textWrap: 'balance',
            }}
          >
            Soluções em irrigação para quem faz o campo produzir.
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-white/85 leading-relaxed max-w-2xl mb-9 font-normal">
            Projetos, equipamentos, peças e serviços especializados para o produtor rural, com agilidade, confiança e parceria.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('hero_solicitar_orcamento')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-display font-bold tracking-wider uppercase text-white bg-[#C46535] hover:bg-[#AB5326] rounded-md shadow-lg transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#17191B] focus-visible:ring-[#C46535]"
            >
              <span>Solicitar Orçamento</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>

            <a
              href="#solucoes"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-xs sm:text-sm font-display font-semibold tracking-wider uppercase text-white border border-white/35 bg-white/10 hover:bg-white/18 backdrop-blur-sm rounded-md transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Conhecer Nossas Soluções</span>
              <ArrowDownRight className="w-4 h-4 shrink-0 text-[#C46535]" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom 3 Institutional Indicators */}
      <div className="relative z-10 border-t border-white/15 bg-[#17191B]/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15">
            {BOTTOM_INDICATORS.map((item) => (
              <div key={item.code} className="py-4 sm:py-5 md:px-6 first:md:pl-0 last:md:pr-0 flex items-start gap-3.5">
                <span className="font-display text-xs font-bold text-[#C46535] tabular-nums pt-0.5 shrink-0">
                  {item.code}
                </span>
                <div>
                  <p className="font-display text-xs sm:text-sm font-bold tracking-wider text-white uppercase">
                    {item.label}
                  </p>
                  <p className="text-xs text-white/70 mt-0.5 leading-snug">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
