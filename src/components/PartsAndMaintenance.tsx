import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Wrench } from 'lucide-react';
import { IMAGES, WHATSAPP_URL, trackWhatsAppClick } from '../constants/irrifer';
import { ResilientImage } from './ResilientImage';

const PARTS_CATEGORIES = [
  {
    id: 'mangueiras',
    title: 'Mangueiras para irrigação',
    description:
      'Mangueiras e linhas de condução para aplicações agrícolas em sistemas de irrigação.',
    image: IMAGES.partHose,
    objectPos: 'object-center',
    alt: 'Mangueira industrial azul em espiral para sistemas de irrigação agrícola',
  },
  {
    id: 'valvulas',
    title: 'Válvulas e reguladores',
    description:
      'Componentes para controle de fluxo e regulagem de pressão na linha hidráulica.',
    image: IMAGES.partValves,
    objectPos: 'object-center',
    alt: 'Válvulas de irrigação e reguladores de pressão hidráulica',
  },
  {
    id: 'conexoes',
    title: 'Conexões e acessórios',
    description:
      'Flanges, acoplamentos e conexões metálicas para montagem e reposição.',
    image: IMAGES.partConnections,
    objectPos: 'object-center',
    alt: 'Conexões flangeadas, luvas e anéis de vedação para irrigação',
  },
  {
    id: 'eixos',
    title: 'Eixos e componentes mecânicos',
    description:
      'Cardans, juntas e peças de transmissão mecânica para conjuntos motrizes.',
    image: IMAGES.partShafts,
    objectPos: 'object-center',
    alt: 'Acoplamento, eixo sem-fim e engrenagem metálicos para transmissão',
  },
  {
    id: 'acessorios-em-geral',
    title: 'Acessórios em geral',
    description:
      'Acessórios diversos, componentes hidráulicos, elétricos e peças de reposição para sistemas de irrigação.',
    image: IMAGES.partGeneral,
    objectPos: 'object-center',
    alt: 'Acessórios e componentes industriais para sistemas de irrigação agrícola',
  },
  {
    id: 'manutencao',
    title: 'Componentes de manutenção',
    description:
      'Itens de reposição para conservação periódica e suporte operacional do sistema.',
    image: IMAGES.solutionSystems,
    objectPos: 'object-[70%_55%]',
    alt: 'Componentes e registros hidráulicos em estação de bombeamento',
  },
];

const MAINTENANCE_SERVICES = [
  'Manutenção preventiva',
  'Avaliação de equipamentos',
  'Identificação de falhas',
  'Substituição de componentes',
];

export function PartsAndMaintenance() {
  return (
    <>
      {/* SEÇÃO 05 — PEÇAS E COMPONENTES */}
      <section id="pecas" className="bg-[#F6F6F5] py-20 lg:py-28 border-t border-[#E7E7E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-display font-bold tracking-[0.18em] uppercase text-[#C46535] mb-3">
                Peças e Reposição
              </p>
              <h2
                className="font-display font-bold text-[#17191B] tracking-tight leading-[1.14]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)',
                  textWrap: 'balance',
                }}
              >
                Peças e componentes para manter sua irrigação em movimento.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#535353] leading-relaxed">
                Encontre atendimento para aquisição de componentes e reposição de peças para seus equipamentos de irrigação. Consulte nossa equipe para verificar aplicação e disponibilidade.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTS_CATEGORIES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="bg-white border border-[#E7E7E7] rounded-lg overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full bg-[#1B1D1F] overflow-hidden border-b border-[#E7E7E7]">
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className={`w-full h-full object-cover transition-transform duration-500 ${item.objectPos}`}
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#17191B] tracking-tight mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#535353] leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(`peca_${item.id}`)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-display font-bold tracking-wider uppercase text-[#305537] border border-[#305537]/30 hover:bg-[#305537] hover:text-white rounded-md transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#305537]"
                  >
                    <span>Consultar Disponibilidade</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 06 — MANUTENÇÃO E SERVIÇOS */}
      <section id="manutencao" className="bg-[#17191B] text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Copy & Services */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2.5 text-xs font-display font-bold tracking-[0.18em] uppercase text-[#C46535] mb-4">
                  <Wrench className="w-4 h-4" />
                  <span>Manutenção e Serviços</span>
                </div>

                <h2
                  className="font-display font-bold text-white tracking-tight leading-[1.14] mb-5"
                  style={{
                    fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)',
                    textWrap: 'balance',
                  }}
                >
                  Quando sua irrigação precisa de atenção, conte com quem entende.
                </h2>

                <p className="text-base sm:text-lg text-white/80 leading-relaxed mb-8">
                  A manutenção adequada ajuda a preservar o funcionamento dos sistemas de irrigação e a reduzir o risco de interrupções inesperadas.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
                  {MAINTENANCE_SERVICES.map((service) => (
                    <div
                      key={service}
                      className="flex items-center gap-3 p-4 rounded-md bg-white/[0.04] border border-white/10"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#C46535] shrink-0" />
                      <span className="text-sm font-medium text-white/95">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('manutencao_solicitar_atendimento')}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-display font-bold tracking-wider uppercase text-white bg-[#C46535] hover:bg-[#AB5326] rounded-md transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Solicitar Atendimento</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </motion.div>

            {/* Right Technician Photography */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-6 rounded-lg overflow-hidden border border-white/15 bg-[#222528] min-h-[320px] lg:min-h-[480px] relative"
            >
              <ResilientImage
                src={IMAGES.maintenanceSection}
                alt="Técnico da IRRIFER realizando manutenção no painel elétrico da torre central do pivô"
                fallbackTitle="Manutenção Especializada"
                className="w-full h-full object-cover object-[50%_58%] lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17191B]/70 via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 07 — FAIXA DE IMPACTO INSTITUCIONAL */}
      <section className="relative bg-[#305537] text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={IMAGES.impactPanorama}
            alt="Vista panorâmica de lavoura verde irrigada por pivô central"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(48, 85, 55, 0.92) 0%, rgba(48, 85, 55, 0.82) 55%, rgba(23, 25, 27, 0.72) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2
              className="font-display font-bold text-white tracking-tight leading-[1.12] mb-4"
              style={{
                fontSize: 'clamp(1.9rem, 3.5vw, 2.85rem)',
                textWrap: 'balance',
              }}
            >
              O campo não para. Sua irrigação precisa acompanhar.
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              Projetos, peças e serviços para quem busca soluções em irrigação agrícola.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('impacto_fale_com_nossa_equipe')}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs sm:text-sm font-display font-bold tracking-wider uppercase text-white bg-[#C46535] hover:bg-[#AB5326] rounded-md shadow-lg transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Fale com Nossa Equipe</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
