// Cena principal: o closer percorre a Jornada na trilha Escola e depois na Capital.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Legenda } from "../plataforma/Legenda";
import { Plataforma } from "../plataforma/Plataforma";
import { avisoEm, depois, estadoEm } from "../plataforma/roteiro";

export const DURACAO_JORNADA = 1200;

// quadros dos cliques
const C = {
  aba: 40,
  escola: 150,
  diagnostico: 235,
  apresentacao: 610,
  links: 800,
  copiar: 870,
  capital: 1000,
  relacionamento: 1060,
  documentos: 1190,
};
const guia = 'details[data-doc="guia-escola"]';

export const Jornada: React.FC = () => {
  const quadro = useCurrentFrame();
  const estado = estadoEm(quadro, {}, [
    [depois(C.aba), { aba: "jornada" }],
    [depois(C.escola), { trilha: "escola" }],
    [depois(C.diagnostico), { etapa: "2-diagnostico" }],
    [depois(C.apresentacao), { etapa: "3-apresentacao" }],
    [depois(C.links), { abertos: ["guia-escola"] }],
    [depois(C.capital), { trilha: "capital", abertos: [] }],
    [depois(C.relacionamento), { etapa: "6-relacionamento" }],
    [depois(C.documentos), { aba: "documentos" }],
  ]);

  return (
    <AbsoluteFill>
      <Plataforma
        estado={estado}
        aviso={avisoEm(quadro, [[depois(C.copiar), "Copiado"]])}
        rolagem={[
          { f: 0, y: 0 },
          { f: 340, dur: 40, sel: ".secao > h2", margem: 28 },
          { f: 500, dur: 40, sel: ".fatos-etapa", margem: 90 },
          { f: 590, dur: 40, y: 0 },
          { f: 700, dur: 40, sel: ".dica", margem: 150 },
          { f: 770, dur: 35, sel: ".docs-etapa", margem: 20 },
          { f: 850, dur: 30, sel: guia, margem: 170 },
          { f: 980, dur: 40, y: 0 },
          { f: 1130, dur: 40, sel: ".docs-etapa", margem: 20 },
        ]}
        camera={[
          { f: 0, escala: 1 },
          { f: 100, dur: 35, escala: 1.28, sel: ".etapas" },
          { f: 138, dur: 30, escala: 1, sel: ".etapas" },
          { f: 380, dur: 35, escala: 1.15, sel: ".detalhe" },
          { f: 450, dur: 30, escala: 1, sel: ".detalhe" },
        ]}
        cursor={[
          { f: 0, x: 860, y: 420 },
          { f: C.aba, dur: 32, sel: '.abas a[data-aba="jornada"]', clique: true },
          { f: 115, dur: 40, sel: '[data-etapa="3-apresentacao"]', dy: 20 },
          { f: C.escola, dur: 25, sel: '[data-trilha="escola"]', clique: true },
          { f: C.diagnostico, dur: 32, sel: '[data-etapa="2-diagnostico"]', clique: true },
          { f: 290, dur: 40, x: 1040, y: 520 },
          { f: C.apresentacao, dur: 30, sel: '[data-etapa="3-apresentacao"]', clique: true },
          { f: 680, dur: 40, x: 1060, y: 560 },
          { f: C.links, dur: 28, sel: `${guia} summary`, dx: -120, clique: true },
          { f: C.copiar, dur: 24, sel: `${guia} .links li:first-child .btn`, clique: true },
          { f: 930, dur: 40, x: 1000, y: 520 },
          { f: C.capital, dur: 22, sel: '[data-trilha="capital"]', clique: true },
          { f: C.relacionamento, dur: 30, sel: '[data-etapa="6-relacionamento"]', clique: true },
          { f: 1110, dur: 40, x: 1080, y: 560 },
          { f: C.documentos, dur: 35, sel: '.abas a[data-aba="documentos"]', clique: true },
        ]}
      />
      <Legenda
        itens={[
          { de: 0, ate: 140, titulo: "Jornada", texto: "O passo a passo da venda, do primeiro contato ao relacionamento." },
          { de: 152, ate: 330, titulo: "Escolha a trilha", texto: "AUVP Escola ou AUVP Capital & Banking: a jornada mostra só o que vale para cada uma." },
          { de: 345, ate: 470, titulo: "Cada etapa explicada", texto: "O objetivo, quando o lead entra e quando ele sai da etapa." },
          { de: 490, ate: 600, titulo: "Números oficiais e o que falta", texto: "Os valores para essa conversa e os materiais que ainda não existem." },
          { de: 615, ate: 790, titulo: "Hora de apresentar", texto: "Uma dica de uso e os materiais oficiais da etapa, prontos para enviar." },
          { de: 805, ate: 990, titulo: "Link ou QR Code", texto: "Copie o link com as UTMs certas ou baixe o QR Code para o lead." },
          { de: 1005, ate: 1185, titulo: "Trilha AUVP Capital", texto: "O onboarding sai da jornada e as lâminas de cada produto aparecem." },
        ]}
      />
    </AbsoluteFill>
  );
};
