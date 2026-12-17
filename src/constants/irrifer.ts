export const WHATSAPP_NUMBER_DISPLAY = '(64) 9955-6053';
export const LANDLINE_NUMBER_DISPLAY = '(64) 3212-6270';

export const WHATSAPP_URL =
  'https://wa.me/556499556053?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20IRRIFER%20e%20quero%20falar%20com%20um%20atendente.';

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Rua+Dona+Helena+Quadra+84+Lote+09+Setor+Pauzanes+Rio+Verde+GO+75904-235';

export const INSTAGRAM_URL = 'https://www.instagram.com/irrifer.rv/';
export const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';

export const COMPANY_ADDRESS = {
  street: 'Rua Dona Helena, Quadra 84, Lote 09',
  neighborhood: 'Setor Pauzanes',
  cityState: 'Rio Verde – GO',
  cep: 'CEP 75904-235',
};

export const IMAGES = {
  heroPivot: '/src/assets/images/hero_center_pivot_1795696919398.jpg',
  aboutField: '/src/assets/images/about_irrifer_field_1795696920511.jpg',
  solutionProjects: '/assets/aistudio/Padro_es_Circulares_na_Paisagem_Agri_cola_7c86b25b.png',
  solutionSystems: '/src/assets/images/solution_systems_pump_1795696922476.jpg',
  solutionPumping: '/assets/aistudio/Estac_a_o_de_Bombas_Industriais_Azuis_3702dbcc.png',
  centerPivot: '/src/assets/images/center_pivot_tech_1795696938091.jpg',
  partsShowcase: '/src/assets/images/parts_irrigation_showcase_1795696923318.jpg',
  partHose: '/assets/aistudio/Mangueira_Industrial_Azul_em_Espiral_7558b705.png',
  partValves: '/assets/aistudio/Va_lvulas_de_Irrigac_a_o_e_Reguladores_de_Pressa_o_bf2210bd.png',
  partConnections: '/assets/aistudio/Componentes_de_Irrigac_a_o_em_Estu_dio_9a3dccf9.png',
  partShafts: '/assets/aistudio/Acoplamento__eixo_e_engrenagem_meta_licos_7bcad40a.png',
  partGeneral: '/assets/aistudio/Componentes_Industriais_em_Composic_a_o_Te_cnica_e04551a6.png',
  maintenanceTech: '/assets/aistudio/Manutenc_a_o_de_Painel_de_Irrigac_a_o_sob_o_Sol_4da5ec45.png',
  maintenanceSection: '/assets/aistudio/Manutenc_a_o_no_Sistema_de_Irrigac_a_o_042689c0.png',
  impactPanorama: '/src/assets/images/impact_panorama_field_1795696923200.jpg',
} as const;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackWhatsAppClick(source: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'whatsapp_click',
        cta_source: source,
        destination: '556499556053',
      });
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', {
          event_category: 'WhatsApp',
          event_label: source,
        });
      }
    }
  } catch {
    // Analytics failure never blocks user navigation
  }
}
