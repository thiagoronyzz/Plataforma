// Agregador das aulas de Redação escritas por partes.
import { redacaoParte1 } from './lessons-redacao-1.js';
import { redacaoParte2 } from './lessons-redacao-2.js';
import { redacaoParte3 } from './lessons-redacao-3.js';

export const redacao = {
  ...redacaoParte1,
  ...redacaoParte2,
  ...redacaoParte3
};
