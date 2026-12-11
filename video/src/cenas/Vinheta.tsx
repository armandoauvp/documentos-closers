// Abertura e fechamento: logo AUVP, nome da Central e uma frase, no preto e dourado da plataforma.
import "../plataforma/fontes";
import React from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";

export const DURACAO_ABERTURA = 130;
export const DURACAO_FECHAMENTO = 160;

const entrada = (quadro: number, de: number) =>
  interpolate(quadro, [de, de + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

type Props = { frase: string; rodape?: string };

const Vinheta: React.FC<Props> = ({ frase, rodape }) => {
  const quadro = useCurrentFrame();
  const [a, b, c, d] = [0, 8, 22, 34].map((de) => entrada(quadro, de));
  const logo = staticFile("plataforma/assets/logo-auvp.svg");
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 40%, #1d1d22 0%, #0D0D0F 62%)",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        color: "#fff",
      }}
    >
      <div
        style={{
          width: 330,
          height: 64,
          background: "#EFBF4E",
          WebkitMask: `url(${logo}) no-repeat center/contain`,
          mask: `url(${logo}) no-repeat center/contain`,
          opacity: a,
          transform: `translateY(${(1 - a) * 24}px)`,
        }}
      />
      <div style={{ width: 120 * b, height: 3, background: "#EFBF4E", margin: "44px 0 40px" }} />
      <h1
        style={{
          margin: 0,
          font: "700 120px/1.05 'Anek Latin', sans-serif",
          letterSpacing: "-.015em",
          opacity: c,
          transform: `translateY(${(1 - c) * 30}px)`,
        }}
      >
        Central de Novos Negócios
      </h1>
      <p
        style={{
          margin: "30px 0 0",
          maxWidth: 1300,
          font: "400 46px/1.35 'Segoe UI', system-ui, sans-serif",
          color: "#D4D4D8",
          opacity: d,
          transform: `translateY(${(1 - d) * 24}px)`,
        }}
      >
        {frase}
      </p>
      {rodape ? (
        <p style={{ position: "absolute", bottom: 90, margin: 0, font: "600 34px 'Anek Latin', sans-serif", color: "#A1A1AA", opacity: d }}>
          {rodape}
        </p>
      ) : null}
    </AbsoluteFill>
  );
};

export const Abertura: React.FC = () => <Vinheta frase="Os materiais oficiais e o passo a passo da venda, num lugar só." />;

export const Fechamento: React.FC = () => (
  <Vinheta
    frase="O material certo para cada etapa da venda."
    rodape="Documentos  ·  Jornada  ·  Fatos  ·  Assistente"
  />
);
