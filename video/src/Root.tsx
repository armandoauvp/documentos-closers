import { Composition, Folder } from "remotion";
import { Assistente, DURACAO_ASSISTENTE } from "./cenas/Assistente";
import { Documentos, DURACAO_DOCUMENTOS } from "./cenas/Documentos";
import { DURACAO_FATOS, Fatos } from "./cenas/Fatos";
import { DURACAO_JORNADA, Jornada } from "./cenas/Jornada";
import { Abertura, DURACAO_ABERTURA, DURACAO_FECHAMENTO, Fechamento } from "./cenas/Vinheta";
import { Demo, DURACAO_DEMO } from "./Demo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Demo" component={Demo} durationInFrames={DURACAO_DEMO} fps={30} width={1920} height={1080} />
      <Folder name="Cenas">
        <Composition id="Abertura" component={Abertura} durationInFrames={DURACAO_ABERTURA} fps={30} width={1920} height={1080} />
        <Composition id="Jornada" component={Jornada} durationInFrames={DURACAO_JORNADA} fps={30} width={1920} height={1080} />
        <Composition id="Documentos" component={Documentos} durationInFrames={DURACAO_DOCUMENTOS} fps={30} width={1920} height={1080} />
        <Composition id="Fatos" component={Fatos} durationInFrames={DURACAO_FATOS} fps={30} width={1920} height={1080} />
        <Composition id="Assistente" component={Assistente} durationInFrames={DURACAO_ASSISTENTE} fps={30} width={1920} height={1080} />
        <Composition id="Fechamento" component={Fechamento} durationInFrames={DURACAO_FECHAMENTO} fps={30} width={1920} height={1080} />
      </Folder>
    </>
  );
};
