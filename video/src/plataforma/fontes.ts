// CSS da plataforma (com as fontes Anek Latin); o quadro só é fotografado com as fontes prontas.
import "../../public/plataforma/plataforma.css";
import { continueRender, delayRender } from "remotion";

const espera = delayRender("Fontes da plataforma");
Promise.all([400, 500, 600, 700].map((p) => document.fonts.load(`${p} 20px "Anek Latin"`))).then(() => continueRender(espera));
