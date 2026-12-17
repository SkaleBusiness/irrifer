import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, MapPin, MessageCircle } from 'lucide-react';
import {
  COMPANY_ADDRESS,
  GOOGLE_MAPS_URL,
  WHATSAPP_URL,
  trackWhatsAppClick,
} from '../constants/irrifer';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'ENTRE EM CONTATO',
    description: 'Fale com a IRRIFER pelo WhatsApp.',
  },
  {
    number: '02',
    title: 'APRESENTE SUA NECESSIDADE',
    description: 'Conte qual equipamento, peça, projeto ou serviço você procura.',
  },
  {
    number: '03',
    title: 'RECEBA NOSSO ATENDIMENTO',
    description: 'A equipe irá orientar você sobre as soluções e os próximos passos.',
  },
];

const FAQ_ITEMS = [
  {
    question: 'A IRRIFER oferece projetos de irrigação?',
    answer:
      'Sim. A IRRIFER realiza o planejamento e a elaboração de projetos de irrigação considerando as características e necessidades específicas de cada propriedade rural.',
  },
  {
    question: 'Quais peças posso encontrar na IRRIFER?',
    answer:
      'Disponibilizamos atendimento para mangueiras, válvulas e reguladores, conexões e acessórios, eixos e componentes mecânicos, peças para pivôs centrais e componentes de manutenção, conforme disponibilidade e aplicação.',
  },
  {
    question: 'A empresa realiza manutenção de sistemas de irrigação?',
    answer:
      'Sim. A equipe oferece atendimento voltado à manutenção preventiva, avaliação de equipamentos, identificação de falhas e substituição de componentes, conforme avaliação da demanda.',
  },
  {
    question: 'Como solicitar um orçamento?',
    answer:
      'Basta clicar em qualquer botão de atendimento do site para falar diretamente com a equipe da IRRIFER pelo WhatsApp oficial (64) 9955-6053 e informar sua necessidade.',
  },
  {
    question: 'A IRRIFER atende outras cidades e estados do Brasil?',
    answer:
      'Sim. Com sede em Rio Verde (GO), a IRRIFER atende comercialmente produtores rurais em Goiás e em todo o território nacional, orientando sobre equipamentos, projetos, peças e serviços conforme a região e a necessidade.',
  },
];

function BrazilGoiasMap() {
  return (
    <div className="relative bg-white border border-[#D5D7D5] rounded-lg p-5 sm:p-7 flex flex-col justify-between shadow-sm">
      <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-[#E7E7E7]">
        <div>
          <span className="text-[0.68rem] font-display font-bold tracking-[0.16em] uppercase text-[#535353] block">
            Sede em Rio Verde – GO
          </span>
          <span className="font-display text-base font-bold text-[#17191B]">
            Atuação em todo o Brasil
          </span>
        </div>
        <span className="text-xs font-display font-semibold text-[#305537] whitespace-nowrap">
          Território Nacional
        </span>
      </div>

      {/* Mapa do Brasil + Destaque exato de Goiás e Rio Verde */}
      <div className="relative w-full">
        <svg
          viewBox="0 0 460 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Mapa do Brasil com destaque para Goiás e a localização exata de Rio Verde"
          className="w-full h-auto"
        >
          {/* Subtle coordinate grid */}
          <line x1="20" y1="80" x2="440" y2="80" stroke="#F0F0EF" strokeWidth="1" />
          <line x1="20" y1="160" x2="440" y2="160" stroke="#F0F0EF" strokeWidth="1" />
          <line x1="20" y1="240" x2="440" y2="240" stroke="#F0F0EF" strokeWidth="1" />
          <line x1="20" y1="320" x2="440" y2="320" stroke="#F0F0EF" strokeWidth="1" />
          <line x1="100" y1="15" x2="100" y2="385" stroke="#F0F0EF" strokeWidth="1" />
          <line x1="200" y1="15" x2="200" y2="385" stroke="#F0F0EF" strokeWidth="1" />
          <line x1="300" y1="15" x2="300" y2="385" stroke="#F0F0EF" strokeWidth="1" />

          {/* Contorno completo do Brasil (escala geográfica fiel) */}
          <path
            d="M146 21L172 28L192 24L225 28L238 56L244 69L264 82L292 92L318 96L345 103L375 122L379 134L378 142L371 157L356 173L345 188L343 206L341 220L335 238L329 256L318 273L313 280L302 280L286 286L274 290L254 304L254 323L242 346L221 364L209 379L196 364L175 343L184 322L198 304L194 288L188 276L170 244L165 216L138 202L116 190L100 168L82 164L61 170L44 156L21 138L36 122L57 107L68 82L84 55L107 32L128 30L146 21Z"
            fill="#E7E7E7"
            fillOpacity="0.65"
            stroke="#535353"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Linhas sutis das grandes regiões brasileiras */}
          <path
            d="M165 216L190 198L212 192L233 191L247 183L254 148L244 69"
            stroke="#535353"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <path
            d="M274 188L298 158L322 142L356 173"
            stroke="#535353"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <path
            d="M188 276L214 268L234 245L263 236L295 248L329 256"
            stroke="#535353"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <path
            d="M198 304L228 292L254 304"
            stroke="#535353"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Estado de Goiás em destaque dentro do Brasil */}
          <path
            d="M247 183L274 188L276 211L263 236L234 245L211 234L220 214L233 191Z"
            fill="#305537"
            fillOpacity="0.28"
            stroke="#305537"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Ondas sutis de alcance nacional a partir de Rio Verde */}
          <circle
            cx="231"
            cy="233"
            r="46"
            stroke="#305537"
            strokeWidth="1"
            strokeDasharray="4 4"
            strokeOpacity="0.4"
          />
          <circle
            cx="231"
            cy="233"
            r="96"
            stroke="#305537"
            strokeWidth="1"
            strokeDasharray="4 6"
            strokeOpacity="0.25"
          />
          <circle
            cx="231"
            cy="233"
            r="148"
            stroke="#C46535"
            strokeWidth="1"
            strokeDasharray="3 7"
            strokeOpacity="0.24"
          />

          {/* Marcador exato de Rio Verde no mapa do Brasil */}
          <circle cx="231" cy="233" r="8" fill="#C46535" fillOpacity="0.28" />
          <circle cx="231" cy="233" r="4" fill="#C46535" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Rótulo BRASIL */}
          <text
            x="130"
            y="128"
            fill="#535353"
            fillOpacity="0.45"
            fontSize="11"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            letterSpacing="0.16em"
          >
            BRASIL
          </text>

          {/* Linha conectora do ponto em Goiás para o Zoom de Goiás */}
          <path
            d="M274 205L336 226"
            stroke="#305537"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* Quadro de Zoom: Estado de Goiás com localização exata de Rio Verde */}
          <g transform="translate(322, 224)">
            <rect
              x="0"
              y="0"
              width="126"
              height="148"
              rx="6"
              fill="#FBFBFB"
              stroke="#D5D7D5"
              strokeWidth="1.2"
            />
            <text
              x="10"
              y="18"
              fill="#305537"
              fontSize="9"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="800"
              letterSpacing="0.08em"
            >
              GOIÁS (GO)
            </text>

            {/* Contorno ampliado fiel do estado de Goiás */}
            <path
              d="M66 30L98 36L101 66L86 98L48 111L20 96L31 70L48 40Z"
              fill="#305537"
              fillOpacity="0.15"
              stroke="#305537"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* Distrito Federal (DF) referência */}
            <rect
              x="76"
              y="64"
              width="11"
              height="7"
              fill="#FFFFFF"
              stroke="#535353"
              strokeOpacity="0.5"
              strokeWidth="0.9"
            />
            <text
              x="90"
              y="70"
              fill="#535353"
              fontSize="7"
              fontFamily="Manrope, sans-serif"
              fontWeight="600"
            >
              DF
            </text>

            {/* Goiânia referência */}
            <circle cx="64" cy="79" r="2.3" fill="#535353" fillOpacity="0.65" />
            <text
              x="69"
              y="81"
              fill="#535353"
              fontSize="7.5"
              fontFamily="Manrope, sans-serif"
              fontWeight="600"
            >
              Goiânia
            </text>

            {/* Rio Verde (Sudoeste Goiano) */}
            <circle cx="44" cy="94" r="9" fill="#C46535" fillOpacity="0.22" />
            <circle cx="44" cy="94" r="4.2" fill="#C46535" stroke="#FFFFFF" strokeWidth="1.4" />

            {/* Badge Rio Verde */}
            <rect x="14" y="118" width="98" height="20" rx="4" fill="#17191B" />
            <text
              x="63"
              y="131.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="700"
              letterSpacing="0.06em"
            >
              RIO VERDE · GO
            </text>
          </g>
        </svg>
      </div>

      <div className="pt-4 mt-2 border-t border-[#E7E7E7] flex flex-wrap items-center justify-between gap-2 text-xs text-[#535353]">
        <span className="inline-flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C46535] inline-block" aria-hidden="true" />
          <span>Sede: Rio Verde (Sudoeste Goiano)</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#305537]/40 border border-[#305537] inline-block" aria-hidden="true" />
          <span>Estado de Goiás</span>
        </span>
      </div>
    </div>
  );
}

export function ProcessGoiasFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* SEÇÃO 08 — COMO FUNCIONA NOSSO ATENDIMENTO */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
            <div className="max-w-2xl">
              <p className="text-xs font-display font-bold tracking-[0.18em] uppercase text-[#C46535] mb-3">
                Atendimento Comercial
              </p>
              <h2
                className="font-display font-bold text-[#17191B] tracking-tight leading-[1.14]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)',
                  textWrap: 'balance',
                }}
              >
                Uma solução começa com uma boa conversa.
              </h2>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('processo_iniciar_atendimento')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-display font-bold tracking-wider uppercase text-white bg-[#305537] hover:bg-[#234029] rounded-md transition-colors duration-200 whitespace-nowrap self-start lg:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#305537]"
            >
              <span>Iniciar Atendimento</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="p-7 sm:p-8 rounded-lg border border-[#E7E7E7] bg-[#FBFBFB] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E7E7E7]">
                    <span className="font-display text-2xl font-extrabold text-[#C46535] tabular-nums">
                      {step.number}
                    </span>
                    <span className="w-6 h-[2px] bg-[#305537]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold tracking-wide text-[#17191B] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#535353] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 09 — DE RIO VERDE PARA TODO O TERRITÓRIO NACIONAL */}
      <section id="contato" className="bg-[#E7E7E7] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Map: Brasil + Goiás + Rio Verde */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <BrazilGoiasMap />
            </motion.div>

            {/* Right Location & Address */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <p className="text-xs font-display font-bold tracking-[0.18em] uppercase text-[#C46535] mb-3">
                Localização e Atuação
              </p>
              <h2
                className="font-display font-bold text-[#17191B] tracking-tight leading-[1.14] mb-5"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)',
                  textWrap: 'balance',
                }}
              >
                De Rio Verde para todo o território nacional.
              </h2>

              <p className="text-base sm:text-[1.0625rem] text-[#535353] leading-relaxed mb-8 max-w-2xl">
                Com sede em Rio Verde, Goiás, a IRRIFER atende comercialmente produtores rurais em todo o território nacional, oferecendo soluções em equipamentos, projetos, peças e serviços de irrigação.
              </p>

              <div className="bg-white border border-[#D5D7D5] rounded-lg p-6 sm:p-7 mb-8 max-w-xl">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-[#305537]/10 text-[#305537] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <address className="not-italic text-sm sm:text-base text-[#17191B] leading-relaxed">
                    <strong className="font-display font-bold block mb-1">
                      IRRIFER – Sistemas de Irrigação
                    </strong>
                    <span className="block text-[#535353]">{COMPANY_ADDRESS.street}</span>
                    <span className="block text-[#535353]">{COMPANY_ADDRESS.neighborhood}</span>
                    <span className="block text-[#535353]">
                      {COMPANY_ADDRESS.cityState} · {COMPANY_ADDRESS.cep}
                    </span>
                  </address>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-display font-bold tracking-wider uppercase text-white bg-[#305537] hover:bg-[#234029] rounded-md transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#305537]"
                >
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Como Chegar</span>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('localizacao_falar_whatsapp')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-display font-bold tracking-wider uppercase text-[#17191B] border border-[#17191B]/25 hover:bg-white rounded-md transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#305537]"
                >
                  <span>Falar no WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#C46535]" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 10 — PERGUNTAS FREQUENTES */}
      <section id="faq" className="bg-white py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-14">
            <p className="text-xs font-display font-bold tracking-[0.18em] uppercase text-[#C46535] mb-3">
              Dúvidas Comerciais e Técnicas
            </p>
            <h2
              className="font-display font-bold text-[#17191B] tracking-tight leading-[1.14]"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.55rem)',
                textWrap: 'balance',
              }}
            >
              Perguntas Frequentes
            </h2>
          </div>

          <div className="divide-y divide-[#E7E7E7] border-t border-b border-[#E7E7E7]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#305537] rounded"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#17191B]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#305537] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C46535]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-base text-[#535353] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEÇÃO 11 — CTA FINAL */}
      <section className="bg-[#305537] text-white py-20 lg:py-24 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-24 w-96 h-96 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 -top-20 w-72 h-72 rounded-full border border-[#C46535]/25"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-display font-bold tracking-[0.18em] uppercase text-[#C46535] mb-3">
            Atendimento Direto
          </p>
          <h2
            className="font-display font-bold text-white tracking-tight leading-[1.12] mb-5"
            style={{
              fontSize: 'clamp(1.95rem, 3.6vw, 3rem)',
              textWrap: 'balance',
            }}
          >
            Sua próxima solução em irrigação começa aqui.
          </h2>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mx-auto mb-9">
            Conte com a IRRIFER para conhecer soluções em projetos, peças e serviços para sua propriedade rural.
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('cta_final_chamar_whatsapp')}
            className="inline-flex items-center justify-center gap-3 px-9 py-4.5 text-sm sm:text-base font-display font-bold tracking-wider uppercase text-white bg-[#C46535] hover:bg-[#AB5326] rounded-md shadow-xl transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>Chamar no WhatsApp</span>
          </a>
        </div>
      </section>
    </>
  );
}
