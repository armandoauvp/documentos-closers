// Vídeo completo: abertura, as quatro seções da Central (a Jornada primeiro) e fechamento.
import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Assistente, DURACAO_ASSISTENTE } from "./cenas/Assistente";
import { Documentos, DURACAO_DOCUMENTOS } from "./cenas/Documentos";
import { DURACAO_FATOS, Fatos } from "./cenas/Fatos";
import { DURACAO_JORNADA, Jornada } from "./cenas/Jornada";
import { Abertura, DURACAO_ABERTURA, DURACAO_FECHAMENTO, Fechamento } from "./cenas/Vinheta";

export const TRANSICAO = 20;
export const DURACAO_DEMO =
  DURACAO_ABERTURA + DURACAO_JORNADA + DURACAO_DOCUMENTOS + DURACAO_FATOS + DURACAO_ASSISTENTE + DURACAO_FECHAMENTO - 2 * TRANSICAO;

// Entre as seções não há transição: o próprio clique na aba troca a tela, como na plataforma.
export const Demo: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Abertura" durationInFrames={DURACAO_ABERTURA}>
      <Abertura />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSICAO })} />
    <TransitionSeries.Sequence name="Jornada" durationInFrames={DURACAO_JORNADA}>
      <Jornada />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="Documentos" durationInFrames={DURACAO_DOCUMENTOS}>
      <Documentos />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="Fatos" durationInFrames={DURACAO_FATOS}>
      <Fatos />
    </TransitionSeries.Sequence>
    <TransitionSeries.Sequence name="Assistente" durationInFrames={DURACAO_ASSISTENTE}>
      <Assistente />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSICAO })} />
    <TransitionSeries.Sequence name="Fechamento" durationInFrames={DURACAO_FECHAMENTO}>
      <Fechamento />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
