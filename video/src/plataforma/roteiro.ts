import { Estado, ESTADO_INICIAL } from "./telas";

/** Estado da tela num quadro: aplica, em ordem, as mudanças cujo quadro já passou. */
export function estadoEm(quadro: number, base: Partial<Estado>, mudancas: [number, Partial<Estado>][]): Estado {
  let e: Estado = { ...ESTADO_INICIAL, ...base };
  for (const [f, m] of mudancas) if (quadro >= f) e = { ...e, ...m };
  return e;
}

/** Aviso "Copiado" por alguns quadros depois de um clique. */
export function avisoEm(quadro: number, avisos: [number, string][], duracao = 60): string | null {
  const a = avisos.find(([f]) => quadro >= f && quadro < f + duracao);
  return a ? a[1] : null;
}

/** Quadro em que o estado muda: logo depois do clique do cursor. */
export const depois = (clique: number) => clique + 3;
