// Documentos: apresentação em destaque, as duas versões do guia e a lâmina de ETFs aberta.
import React from "react";
import { AbsoluteFill, Easing, IFrame, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Legenda } from "../plataforma/Legenda";
import { Plataforma } from "../plataforma/Plataforma";
import { avisoEm, depois, estadoEm } from "../plataforma/roteiro";

export const DURACAO_DOCUMENTOS = 760;

const C = { copiar: 170, etfs: 560, fecha: 700, fatos: 750 };
const ABA = '.abas a[data-aba="documentos"]';

// Lâmina aberta "em nova aba": janela com a página real, rolando de cima a baixo
const LaminaAberta: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const quadro = useCurrentFrame();
  if (quadro < de || quadro >= ate) return null;
  const v = Math.min(
    interpolate(quadro, [de, de + 14], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }),
    interpolate(quadro, [ate - 12, ate], [1, 0], { extrapolateLeft: "clamp" }),
  );
  const escala = 0.72;
  const visivel = 590;
  const rolagem = interpolate(quadro, [de + 40, ate - 30], [0, 1878 * escala - visivel], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  return (
    <div style={{ position: "absolute", inset: 0, background: `rgba(13,13,15,${0.78 * v})`, zIndex: 40 }}>
      <div
        style={{
          position: "absolute",
          // à direita, para não ficar sob a legenda
          left: 640,
          top: 36,
          width: 794 * escala,
          background: "#fff",
          boxShadow: "0 30px 80px rgba(0,0,0,.5)",
          opacity: v,
          transform: `translateY(${(1 - v) * 40}px)`,
        }}
      >
        <div style={{ height: 34, background: "#26262B", display: "flex", alignItems: "center", gap: 8, padding: "0 12px" }}>
          {["#52525B", "#52525B", "#52525B"].map((c, i) => (
            <span key={i} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />
          ))}
          <span style={{ marginLeft: 10, font: "600 12px 'Anek Latin', sans-serif", color: "#D4D4D8" }}>laminas-auvp-etfs.html</span>
        </div>
        <div style={{ height: visivel, overflow: "hidden", position: "relative" }}>
          <IFrame
            src={staticFile("plataforma/docs/laminas-auvp-etfs.html")}
            style={{
              width: 794,
              height: 1878,
              border: 0,
              transformOrigin: "0 0",
              transform: `translateY(${-rolagem}px) scale(${escala})`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const Documentos: React.FC = () => {
  const quadro = useCurrentFrame();
  const estado = estadoEm(quadro, { aba: "documentos" }, [[depois(C.fatos), { aba: "fatos" }]]);
  return (
    <AbsoluteFill>
      <Plataforma
        estado={estado}
        aviso={avisoEm(quadro, [[depois(C.copiar), "Link copiado"]])}
        sobre={<LaminaAberta de={depois(C.etfs)} ate={C.fecha} />}
        rolagem={[
          { f: 0, y: 0 },
          { f: 100, dur: 40, sel: ".destaque", margem: 24 },
          { f: 310, dur: 40, sel: '[data-doc="guia-escola"]', margem: 24 },
          { f: 480, dur: 45, sel: '[data-parte="etfs"]', margem: 150 },
          { f: 740, dur: 30, y: 0 },
        ]}
        camera={[
          { f: 0, escala: 1 },
          { f: 345, dur: 30, escala: 1.25, sel: '[data-doc="guia-escola"] .doc__versao', dx: 200 },
          { f: 420, dur: 30, escala: 1.25, sel: '[data-doc="guia-escola-formulario"] .doc__versao', dx: 200 },
          { f: 460, dur: 30, escala: 1, sel: '[data-doc="guia-escola-formulario"] .doc__versao' },
        ]}
        cursor={[
          { f: 0, sel: ABA },
          { f: 60, dur: 40, x: 900, y: 380 },
          { f: C.copiar, dur: 35, sel: ".destaque .copiar-link", clique: true },
          { f: 345, dur: 40, sel: '[data-doc="guia-escola"] .doc__versao', dx: 40, dy: 10 },
          { f: 420, dur: 35, sel: '[data-doc="guia-escola-formulario"] .doc__versao', dx: 40, dy: 10 },
          { f: C.etfs, dur: 40, sel: '[data-parte="etfs"] .parte__capa', clique: true },
          { f: 600, dur: 20, x: 1150, y: 600 },
          { f: C.fatos, dur: 35, sel: '.abas a[data-aba="fatos"]', clique: true },
        ]}
      />
      <Legenda
        itens={[
          { de: 5, ate: 150, titulo: "Documentos", texto: "Todos os materiais oficiais num lugar só, sempre na versão atual." },
          { de: 155, ate: 290, titulo: "Apresentação de vendas", texto: "Em destaque no topo: abra para conduzir a reunião ou copie o link." },
          { de: 300, ate: 470, titulo: "Guia em duas versões", texto: "O botão final leva ao WhatsApp ou ao formulário. Envie a que serve para o lead." },
          { de: 480, ate: 600, titulo: "Uma lâmina por produto", texto: "Envie só a do produto indicado, em PDF ou HTML." },
          { de: 605, ate: 735, titulo: "A lâmina oficial", texto: "Exatamente a página que o lead recebe." },
        ]}
      />
    </AbsoluteFill>
  );
};
