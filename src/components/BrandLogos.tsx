interface IrriferLogoProps {
  variant?: 'dark-text' | 'light-text';
  compact?: boolean;
}

const IRRIFER_LOGO_LIGHT_BG = '/assets/aistudio/logo_para_fundos_brancos_e_claros_e7f75e75.png';
const IRRIFER_LOGO_DARK_BG = '/assets/aistudio/logo_para_fundos_escuros_69993019.png';

export function IrriferLogo({ variant = 'dark-text', compact = false }: IrriferLogoProps) {
  const src = variant === 'light-text' ? IRRIFER_LOGO_DARK_BG : IRRIFER_LOGO_LIGHT_BG;

  return (
    <img
      src={src}
      alt="IRRIFER – Sistemas de Irrigação"
      className={`w-auto object-contain select-none shrink-0 transition-all duration-200 ${
        compact ? 'h-8 sm:h-9' : 'h-9 sm:h-11'
      }`}
    />
  );
}
