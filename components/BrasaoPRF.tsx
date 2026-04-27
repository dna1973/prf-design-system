import React from 'react';

// importes dos assets — ajustar o path conforme estrutura do projeto
import brasaoUrl from '../assets/images/brasao-cmyk.png';

export interface BrasaoPRFProps {
  /** largura em pixels (padrão: 80) */
  size?: number;
  /** className para Tailwind ou CSS */
  className?: string;
  /** estilos inline adicionais */
  style?: React.CSSProperties;
  /** texto alternativo (acessibilidade) */
  alt?: string;
}

/**
 * Brasão oficial da Polícia Rodoviária Federal.
 *
 * Composição original em CMYK. Reúne escudo institucional, brasão da República
 * Federativa do Brasil ao centro, e fitas com a denominação
 * "POLÍCIA RODOVIÁRIA FEDERAL".
 *
 * Diretrizes (MIV 7.0, Caderno 02):
 * - tamanho mínimo: 24mm impresso / 64px digital
 * - área de respiro: ≥1x ao redor (x = 1/4 da altura)
 * - NÃO distorcer, rotacionar ou aplicar efeitos
 */
export const BrasaoPRF: React.FC<BrasaoPRFProps> = ({
  size = 80,
  className,
  style,
  alt = 'Brasão da Polícia Rodoviária Federal',
}) => (
  <img
    src={brasaoUrl}
    alt={alt}
    width={size}
    className={className}
    style={{ display: 'block', height: 'auto', ...style }}
  />
);

export default BrasaoPRF;
