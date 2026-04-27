import React from 'react';

import logotipoAzul from '../assets/images/logotipo-azul.png';
import logotipoAmarelo from '../assets/images/logotipo-amarelo.png';
import logotipoBranco from '../assets/images/logotipo-branco.png';

export type LogotipoVariant = 'azul' | 'amarelo' | 'branco';

export interface LogotipoPRFProps {
  /**
   * Variação do logotipo (MIV 7.0, Caderno 02, pág. 12):
   * - `azul`     → primário, sobre fundo branco
   * - `amarelo`  → institucional, sobre Azul PRF
   * - `branco`   → negativo, sobre fundos pretos/fotografias
   *
   * NÃO existe variação válida para fundo Amarelo PRF + texto branco
   * (falha WCAG 2.1 AA, contraste 1.54:1).
   * Para Amarelo PRF de fundo, use a variante "azul".
   */
  variant?: LogotipoVariant;
  /** altura em pixels (padrão: 40) */
  height?: number;
  /** className para Tailwind ou CSS */
  className?: string;
  /** estilos inline adicionais */
  style?: React.CSSProperties;
  /** texto alternativo (acessibilidade) */
  alt?: string;
}

const sources: Record<LogotipoVariant, string> = {
  azul: logotipoAzul,
  amarelo: logotipoAmarelo,
  branco: logotipoBranco,
};

/**
 * Logotipo "PRF" oficial em variações autorizadas.
 *
 * Combinações válidas (MIV 7.0, Caderno 02, pág. 12):
 *   variant="azul"     sobre fundo Branco        ✓ Primário
 *   variant="amarelo"  sobre fundo Azul PRF      ✓ Institucional
 *   variant="azul"     sobre fundo Amarelo PRF   ✓ Alerta/sinalização
 *   variant="branco"   sobre fundo Preto/Foto    ✓ Negativo
 */
export const LogotipoPRF: React.FC<LogotipoPRFProps> = ({
  variant = 'azul',
  height = 40,
  className,
  style,
  alt = 'Polícia Rodoviária Federal',
}) => (
  <img
    src={sources[variant]}
    alt={alt}
    className={className}
    style={{
      display: 'block',
      height: `${height}px`,
      width: 'auto',
      ...style,
    }}
  />
);

export default LogotipoPRF;
