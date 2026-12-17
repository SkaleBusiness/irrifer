import { motion } from 'motion/react';
import { ArrowRight, Handshake, ShieldCheck, Zap } from 'lucide-react';
import { IMAGES, WHATSAPP_URL, trackWhatsAppClick } from '../constants/irrifer';
import { ResilientImage } from './ResilientImage';

const INSTITUTIONAL_PILLARS = [
  {
    icon: Zap,
    title: 'AGILIDADE',
    description: 'Atendimento objetivo e atenção às necessidades do produtor.',
  },
  {
    icon: ShieldCheck,
    title: 'CONFIANÇA',
    description: 'Transparência e responsabilidade em cada atendimento.',
  },
  {
    icon: Handshake,
    title: 'PARCERIA',
    description: 'Relacionamento construído com compromisso e proximidade.',
  },
];

const SOLUTIONS = [
  {
    code: '01',
    title: 'PROJETOS DE IRRIGAÇÃO',
    description:
      'Planejamento de sistemas considerando as características e necessidades da propriedade rural.',
    image: IMAGES.solutionProjects,
    objectClass: 'object-[50%_72%]',
    alt: 'Vista aérea de pivôs centrais e planejamento de áreas irrigadas',
    ctaSource: 'solucao_projetos_de_irrigacao',
  },
  {
    code: '02',
    title: 'SISTEMAS DE BOMBEAMENTO',
    description:
      'Conjuntos motobomba e soluções de bombeamento para captação e condução de água na irrigação agrícola.',
    image: IMAGES.solutionPumping,
    alt: 'Estação de bombeamento com conjuntos motobomba industriais para irrigação agrícola',
    ctaSource: 'solucao_sistemas_de_bombeamento',
  },
  {
    code: '03',
    title: 'MANUTENÇÃO ESPECIALIZADA',
    description:
      'Serviços de manutenção para auxiliar na conservação e no funcionamento dos equipamentos.',
    image: IMAGES.maintenanceTech,
    objectClass: 'object-[50%_48%]',
    alt: 'Técnico da IRRIFER realizando manutenção em painel elétrico de pivô central',
    ctaSource: 'solucao_manutencao_especializada',
  },
  {
    code: '04',
    title: 'PEÇAS E COMPONENTES',
    description:
      'Venda de peças e componentes utilizados em sistemas de irrigação, conforme disponibilidade e aplicação.',
    image: IMAGES.partsShowcase,
    alt: 'Peças e componentes hidráulicos e mecânicos para sistemas de irrigação',
    ctaSource: 'solucao_pecas_e_componentes',
  },
];

export function AboutAndSolutions() {
  return (
    <>
      {/* SEÇÃO 02 — SOBRE A IRRIFER */}
      <section id="sobre" className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Coluna esquerda: Fotografia técnica no ambiente rural */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 relative rounded-lg overflow-hidden bg-[#E7E7E7] min-h-[320px] lg:min-h-[520px]"
            >
              <ResilientImage
                src={IMAGES.aboutField}
                alt="Equipe técnica analisando sistema de irrigação por pivô central em lavoura"
                className="w-full h-full object-cover object-center lg:h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#17191B]/80 via-[#17191B]/30 to-transparent p-6">
                <p className="text-xs font-display font-semibold tracking-wider uppercase text-white/85">
                  Rio Verde · Goiás
                </p>
                <p className="text-sm text-white/95 font-medium mt-1">
                  Atendimento dedicado ao produtor rural
                </p>
              </div>
            </motion.div>

            {/* Coluna direita: Texto institucional + 3 Pilares */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-display font-bold tracking-[0.18em] uppercase text-[#C46535] mb-3">
                  Sobre a IRRIFER
                </p>
                <h2
                  className="font-display font-bold text-[#17191B] tracking-tight leading-[1.15] mb-6"
                  style={{
                    fontSize: 'clamp(1.75rem, 3vw, 2.55rem)',
                    textWrap: 'balance',
                  }}
                >
                  Quem entende do campo, entende a importância de uma irrigação eficiente.
                </h2>
                <p className="text-base sm:text-[1.0625rem] text-[#535353] leading-relaxed mb-10 max-w-2xl">
                  A IRRIFER – Sistemas de Irrigação oferece projetos, equipamentos, peças e serviços voltados às necessidades do produtor rural. Localizada em Rio Verde, Goiás, a empresa tem como diferenciais a rapidez, a honestidade e a parceria, buscando soluções que atendam às demandas de cada cliente.
                </p>
              </div>

              {/* Três diferenciais institucionais */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-9">
                {INSTITUTIONAL_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="p-5 rounded-lg border border-[#E7E7E7] bg-[#FBFBFB] flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-md bg-[#305537]/10 text-[#305537] flex items-center justify-center mb-4">
                          <Icon className="w-5 h-5" strokeWidth={1.75} />
                        </div>
                        <h3 className="font-display text-sm font-bold tracking-wider text-[#17191B] mb-2">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-[#535353] leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('sobre_fale_com_a_irrifer')}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-display font-bold tracking-wider uppercase text-white bg-[#305537] hover:bg-[#234029] rounded-md transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#305537]"
                >
                  <span>Fale com a IRRIFER</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 03 — NOSSAS SOLUÇÕES */}
      <section id="solucoes" className="bg-[#305537] text-white py-20 lg:py-28 relative overflow-hidden">
        {/* Subtle technical grid accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 85% 15%, #FFFFFF 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 lg:mb-16">
            <p className="text-xs font-display font-bold tracking-[0.18em] uppercase text-[#C46535] mb-3">
              Nossas Soluções
            </p>
            <h2
              className="font-display font-bold text-white tracking-tight leading-[1.14] mb-4"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Soluções completas para sua irrigação.
            </h2>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Conheça as soluções da IRRIFER para apoiar o funcionamento e o desenvolvimento dos sistemas de irrigação no campo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SOLUTIONS.map((solution, index) => (
              <motion.article
                key={solution.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group bg-[#234029] border border-white/15 rounded-lg overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-white/30"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#17191B] relative">
                  <ResilientImage
                    src={solution.image}
                    alt={solution.alt}
                    fallbackTitle={solution.title}
                    className={`w-full h-full object-cover ${'objectClass' in solution && solution.objectClass ? solution.objectClass : 'object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#234029]/80 via-transparent to-transparent" />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs font-display font-bold tracking-widest text-[#C46535] mb-3">
                      <span className="tabular-nums">{solution.code}</span>
                      <span className="h-[1px] w-6 bg-[#C46535]/60" aria-hidden="true" />
                      <span className="text-white/60 uppercase">Solução IRRIFER</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                      {solution.title}
                    </h3>

                    <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-7">
                      {solution.description}
                    </p>
                  </div>

                  <div>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick(solution.ctaSource)}
                      className="inline-flex items-center gap-2 px-5 py-3 text-xs font-display font-bold tracking-wider uppercase text-white bg-[#C46535] hover:bg-[#AB5326] rounded-md transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Falar com especialista</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
