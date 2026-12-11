// A Central "rodando" dentro do vídeo: uma tela de 1280x720 com o CSS real da plataforma,
// ampliada para 1920x1080. Rolagem, câmera e cursor seguem quadros-chave que apontam para
// elementos da tela (seletores CSS), medidos a cada quadro.
import "./fontes";
import React, { useLayoutEffect, useRef } from "react";
import { continueRender, delayRender, Easing, interpolate, useCurrentFrame } from "remotion";
import { capas, Estado, geradoEm, tela } from "./telas";

export const LARGURA = 1280;
export const ALTURA = 720;
const TOPO = 64;

// Miniaturas precisam estar carregadas antes de fotografar o quadro
const esperaCapas = delayRender("Miniaturas dos documentos");
Promise.all(
  capas().map(
    (src) =>
      new Promise<void>((ok) => {
        const img = new Image();
        img.onload = img.onerror = () => ok();
        img.src = src;
      }),
  ),
).then(() => continueRender(esperaCapas));

// ---------- quadros-chave

type Alvo = { sel?: string; x?: number; y?: number; dx?: number; dy?: number };
/** f: quadro em que o movimento termina; dur: quadros de movimento antes de f (padrão 20). */
export type ChaveRolagem = { f: number; dur?: number; sel?: string; y?: number; margem?: number };
export type ChaveCursor = Alvo & { f: number; dur?: number; clique?: boolean };
export type ChaveCamera = Alvo & { f: number; dur?: number; escala: number };

const suave = Easing.bezier(0.45, 0, 0.2, 1);

/** Valor animado: parado no último quadro-chave até começar o movimento para o próximo. */
function animar<K extends { f: number; dur?: number }>(chaves: K[], quadro: number, valor: (k: K) => number): number {
  if (!chaves.length) return 0;
  let i = chaves.findIndex((k) => k.f > quadro);
  if (i === 0) return valor(chaves[0]);
  if (i < 0) return valor(chaves[chaves.length - 1]);
  const a = chaves[i - 1];
  const b = chaves[i];
  const inicio = Math.max(a.f, b.f - (b.dur ?? 20));
  const t = interpolate(quadro, [inicio, b.f], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: suave });
  return valor(a) + (valor(b) - valor(a)) * t;
}

// ---------- componente

type Props = {
  estado: Estado;
  rolagem?: ChaveRolagem[];
  cursor?: ChaveCursor[];
  camera?: ChaveCamera[];
  aviso?: string | null;
  /** Conteúdo por cima da tela (por exemplo, um documento aberto em nova aba), em coordenadas de 1280x720. */
  sobre?: React.ReactNode;
};

export const Plataforma: React.FC<Props> = ({ estado, rolagem = [], cursor = [], camera = [], aviso, sobre }) => {
  const quadro = useCurrentFrame();
  const raiz = useRef<HTMLDivElement>(null);
  const conteudo = useRef<HTMLDivElement>(null);
  const janela = useRef<HTMLDivElement>(null);
  const lente = useRef<HTMLDivElement>(null);
  const seta = useRef<HTMLDivElement>(null);
  const onda = useRef<HTMLDivElement>(null);
  const html = tela(estado);

  useLayoutEffect(() => {
    const r = raiz.current!;
    const c = conteudo.current!;
    const caixa = () => r.getBoundingClientRect();
    const k = () => caixa().width / LARGURA;
    // posição de um elemento em coordenadas da tela (1280x720), já com a rolagem aplicada
    const medir = (sel: string) => {
      const el = r.querySelector(sel);
      if (!el) return null;
      const e = el.getBoundingClientRect();
      const b = caixa();
      return { x: (e.left - b.left) / k(), y: (e.top - b.top) / k(), w: e.width / k(), h: e.height / k() };
    };

    // 1. rolagem
    c.style.transform = "none";
    const maximo = Math.max(0, c.scrollHeight - (ALTURA - TOPO));
    const topoDoConteudo = (c.getBoundingClientRect().top - caixa().top) / k();
    const y = animar(rolagem, quadro, (ch) => {
      if (ch.y !== undefined) return ch.y;
      const m = ch.sel ? medir(ch.sel) : null;
      return m ? m.y - topoDoConteudo - (ch.margem ?? 24) : 0;
    });
    c.style.transform = `translateY(${-Math.min(maximo, Math.max(0, y))}px)`;

    // 2. cursor (a ponta da seta no centro do alvo)
    const ponto = (a: Alvo, eixo: "x" | "y") => {
      if (a.sel) {
        const m = medir(a.sel);
        if (m) return eixo === "x" ? m.x + m.w / 2 + (a.dx ?? 0) : m.y + m.h / 2 + (a.dy ?? 0);
      }
      return (eixo === "x" ? a.x : a.y) ?? (eixo === "x" ? LARGURA / 2 : ALTURA / 2);
    };
    if (seta.current && cursor.length) {
      const cx = animar(cursor, quadro, (a) => ponto(a, "x"));
      const cy = animar(cursor, quadro, (a) => ponto(a, "y"));
      const clique = cursor.find((a) => a.clique && quadro >= a.f && quadro < a.f + 14);
      const p = clique ? (quadro - clique.f) / 14 : 1;
      const aperto = clique ? 1 - 0.18 * Math.sin(Math.min(1, p * 2) * Math.PI) : 1;
      seta.current.style.transform = `translate(${cx}px, ${cy}px) scale(${aperto})`;
      seta.current.style.opacity = "1";
      if (onda.current) {
        onda.current.style.transform = `translate(${cx}px, ${cy}px) scale(${0.3 + p * 1.2})`;
        onda.current.style.opacity = clique ? String(0.9 * (1 - p)) : "0";
      }
    }

    // 3. câmera: aproxima no alvo sem mostrar além das bordas
    if (lente.current) {
      const s = camera.length ? animar(camera, quadro, (a) => a.escala) : 1;
      const fx = camera.length ? animar(camera, quadro, (a) => ponto(a, "x")) : LARGURA / 2;
      const fy = camera.length ? animar(camera, quadro, (a) => ponto(a, "y")) : ALTURA / 2;
      const tx = Math.min(0, Math.max(LARGURA - LARGURA * s, LARGURA / 2 - fx * s));
      const ty = Math.min(0, Math.max(ALTURA - ALTURA * s, ALTURA / 2 - fy * s));
      lente.current.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
    }
  });

  return (
    <div style={{ width: 1920, height: 1080, overflow: "hidden", background: "#0D0D0F" }}>
      <div style={{ width: LARGURA, height: ALTURA, transform: `scale(${1920 / LARGURA})`, transformOrigin: "0 0" }}>
        <div ref={lente} style={{ width: LARGURA, height: ALTURA, transformOrigin: "0 0", position: "relative" }}>
          <div
            ref={raiz}
            className="plat"
            style={
              {
                "--meia-tela": `${LARGURA / 2}px`,
                width: LARGURA,
                height: ALTURA,
                overflow: "hidden",
                position: "relative",
                display: "flex",
                flexDirection: "column",
              } as React.CSSProperties
            }
          >
            <header className="topo" style={{ flex: "none" }}>
              <div className="topo__in">
                <a className="marca">
                  <span className="logo" />
                  <span className="marca__nome">Central de Novos Negócios</span>
                </a>
                <nav className="abas">
                  {(["documentos", "jornada", "fatos", "assistente"] as const).map((aba) => (
                    <a key={aba} data-aba={aba} aria-current={estado.aba === aba ? "page" : undefined}>
                      {aba[0].toUpperCase() + aba.slice(1)}
                      {aba === "jornada" ? <span className="beta">Beta</span> : null}
                    </a>
                  ))}
                </nav>
                <a className="sair">Sair</a>
              </div>
            </header>
            <div ref={janela} style={{ flex: 1, overflow: "hidden", position: "relative" }}>
              <div ref={conteudo} style={{ willChange: "transform" }}>
                <main dangerouslySetInnerHTML={{ __html: html }} />
                <footer className="rodape">
                  <span className="logo" />
                  <span style={{ marginLeft: "auto" }}>{geradoEm()}</span>
                </footer>
              </div>
            </div>
            {aviso ? <div className="aviso-copia">{aviso}</div> : null}
            {sobre}
          </div>
          {cursor.length ? (
            <>
              <div
                ref={onda}
                style={{
                  position: "absolute",
                  left: -22,
                  top: -22,
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  border: "3px solid #EFBF4E",
                  opacity: 0,
                  pointerEvents: "none",
                }}
              />
              <div ref={seta} style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", opacity: 0, pointerEvents: "none" }}>
                <svg width="26" height="30" viewBox="0 0 26 30" style={{ display: "block", filter: "drop-shadow(0 2px 3px rgba(0,0,0,.35))" }}>
                  <path d="M2 2 L2 24 L8 18.5 L12.5 28 L16.5 26.2 L12.2 17 L20 17 Z" fill="#fff" stroke="#0D0D0F" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
};
