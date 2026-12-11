// Fatos: busca por "taxa" e a lista mostra cada valor oficial e onde ele aparece.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Legenda } from "../plataforma/Legenda";
import { Plataforma } from "../plataforma/Plataforma";
import { avisoEm, depois, estadoEm } from "../plataforma/roteiro";

export const DURACAO_FATOS = 340;

const C = { busca: 45, copiar: 250, assistente: 330 };
const BUSCA = "taxa";
const linha = 'tr[data-chave="etfs.taxas_faixa"]';

export const Fatos: React.FC = () => {
  const quadro = useCurrentFrame();
  // digita uma letra a cada 5 quadros, depois do clique no campo
  const letras = Math.max(0, Math.min(BUSCA.length, Math.floor((quadro - C.busca - 8) / 5) + 1));
  const estado = estadoEm(quadro, { aba: "fatos", busca: BUSCA.slice(0, letras) }, [[depois(C.assistente), { aba: "assistente" }]]);
  return (
    <AbsoluteFill>
      <Plataforma
        estado={estado}
        aviso={avisoEm(quadro, [[depois(C.copiar), "Copiado"]])}
        rolagem={[
          { f: 0, y: 0 },
          { f: 160, dur: 45, sel: linha, margem: 250 },
          { f: 320, dur: 30, y: 0 },
        ]}
        camera={[
          { f: 0, escala: 1 },
          { f: 210, dur: 30, escala: 1.15, sel: linha },
          { f: 280, dur: 25, escala: 1, sel: linha },
        ]}
        cursor={[
          { f: 0, sel: '.abas a[data-aba="fatos"]' },
          { f: C.busca, dur: 35, sel: "#busca", dx: -180, clique: true },
          { f: 170, dur: 40, x: 980, y: 520 },
          { f: C.copiar, dur: 30, sel: `${linha} .acao .btn`, clique: true },
          { f: C.assistente, dur: 35, sel: '.abas a[data-aba="assistente"]', clique: true },
        ]}
      />
      <Legenda
        itens={[
          { de: 5, ate: 140, titulo: "Fatos", texto: "Taxas, prazos, links e avisos oficiais, com busca." },
          { de: 150, ate: 325, titulo: "Onde cada número aparece", texto: "Cada valor mostra em quais documentos está. Mudou? Todos são atualizados juntos." },
        ]}
      />
    </AbsoluteFill>
  );
};
