// Legenda no canto inferior esquerdo, no estilo da plataforma (preto, fio dourado, Anek Latin).
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

export type ItemLegenda = { de: number; ate: number; titulo: string; texto: string };

export const Legenda: React.FC<{ itens: ItemLegenda[]; lado?: "esquerda" | "direita" }> = ({ itens, lado = "esquerda" }) => {
  const quadro = useCurrentFrame();
  const item = itens.find((i) => quadro >= i.de && quadro < i.ate);
  if (!item) return null;
  const entra = interpolate(quadro, [item.de, item.de + 12], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const sai = interpolate(quadro, [item.ate - 10, item.ate], [1, 0], { extrapolateLeft: "clamp", easing: Easing.in(Easing.cubic) });
  const v = Math.min(entra, sai);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          bottom: 64,
          [lado === "esquerda" ? "left" : "right"]: 64,
          maxWidth: 760,
          boxSizing: "border-box",
          background: "rgba(13,13,15,.94)",
          borderLeft: "6px solid #EFBF4E",
          padding: "30px 40px 32px",
          boxShadow: "0 18px 50px rgba(0,0,0,.35)",
          opacity: v,
          transform: `translateY(${(1 - v) * 30}px)`,
        }}
      >
        <div style={{ font: "700 50px/1.1 'Anek Latin', sans-serif", color: "#EFBF4E", letterSpacing: "-.01em" }}>{item.titulo}</div>
        <div style={{ font: "400 32px/1.35 'Segoe UI', system-ui, sans-serif", color: "#fff", marginTop: 12 }}>{item.texto}</div>
      </div>
    </AbsoluteFill>
  );
};
