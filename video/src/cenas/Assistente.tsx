// Assistente: os passos para usar a base oficial no claude.ai.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Legenda } from "../plataforma/Legenda";
import { Plataforma } from "../plataforma/Plataforma";
import { avisoEm, depois, estadoEm } from "../plataforma/roteiro";

export const DURACAO_ASSISTENTE = 280;

const C = { copiar: 225 };
const pergunta = ".exemplos li:nth-child(2)";

export const Assistente: React.FC = () => {
  const quadro = useCurrentFrame();
  const estado = estadoEm(quadro, { aba: "assistente" }, []);
  return (
    <AbsoluteFill>
      <Plataforma
        estado={estado}
        aviso={avisoEm(quadro, [[depois(C.copiar), "Pergunta copiada"]])}
        rolagem={[
          { f: 0, y: 0 },
          { f: 90, dur: 40, sel: ".passos", margem: 20 },
          { f: 185, dur: 40, sel: ".passo-perguntas", margem: 30 },
        ]}
        cursor={[
          { f: 0, sel: '.abas a[data-aba="assistente"]' },
          { f: 110, dur: 50, x: 900, y: 430 },
          { f: C.copiar, dur: 30, sel: `${pergunta} .btn`, clique: true },
        ]}
      />
      <Legenda
        itens={[
          { de: 5, ate: 150, titulo: "Assistente", texto: "A base oficial dentro do Claude: o time pergunta e recebe a resposta com a fonte." },
          { de: 155, ate: 280, titulo: "Perguntas do dia a dia", texto: "Taxas, o que enviar em cada etapa e até a mensagem para o lead." },
        ]}
      />
    </AbsoluteFill>
  );
};
