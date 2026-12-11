// Copia a plataforma já gerada (../site) para public/plataforma, para o vídeo usar o mesmo
// visual e os mesmos dados. Rode antes: python scripts/build.py (na raiz do repositório).
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const site = join(aqui, "..", "site");
const destino = join(aqui, "public", "plataforma");

if (!existsSync(join(site, "dados.json"))) {
  console.error("Não achei ../site/dados.json. Rode python scripts/build.py na raiz do repositório.");
  process.exit(1);
}

rmSync(destino, { recursive: true, force: true });
mkdirSync(join(destino, "impressos"), { recursive: true });
cpSync(join(site, "assets"), join(destino, "assets"), { recursive: true });
cpSync(join(site, "dados.json"), join(destino, "dados.json"));
cpSync(join(site, "impressos"), join(destino, "impressos"), { recursive: true, filter: (p) => !p.endsWith(".pdf") });
// a lâmina de ETFs abre "em nova aba" na cena de Documentos
mkdirSync(join(destino, "docs"), { recursive: true });
cpSync(join(site, "docs", "laminas", "laminas-auvp-etfs.html"), join(destino, "docs", "laminas-auvp-etfs.html"));
// instruções do Assistente, sem o cabeçalho de uso (como a plataforma mostra)
const prompt = readFileSync(join(site, "prompt.md"), "utf8");
writeFileSync(join(destino, "prompt.json"), JSON.stringify({ texto: prompt.split(/\n---\n/).slice(1).join("\n---\n").trim() || prompt }));
writeFileSync(join(destino, "plataforma.css"), escopar(readFileSync(join(site, "app.css"), "utf8")));
console.log("OK: public/plataforma atualizado a partir de ../site");

// O CSS da plataforma vale para a página inteira (body, :root, vw). No vídeo ele precisa valer
// só dentro de .plat, uma "tela" de 1280 px: prefixa os seletores, troca 50vw pela meia largura
// dessa tela e descarta os @media de celular (no estúdio a janela pode ser estreita).
function escopar(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/50vw/g, "var(--meia-tela)");
  let saida = "";
  let i = 0;
  while (i < css.length) {
    const abre = css.indexOf("{", i);
    if (abre < 0) break;
    const cabeca = css.slice(i, abre).trim();
    // acha o fechamento correspondente (blocos @media têm chaves internas)
    let nivel = 1;
    let j = abre + 1;
    while (nivel && j < css.length) {
      if (css[j] === "{") nivel++;
      else if (css[j] === "}") nivel--;
      j++;
    }
    const corpo = css.slice(abre + 1, j - 1);
    if (cabeca.startsWith("@font-face")) saida += `${cabeca}{${corpo}}\n`;
    else if (!cabeca.startsWith("@")) {
      const sel = cabeca
        .split(",")
        .map((s) => s.trim())
        .map((s) => (/^(html|body|:root)$/.test(s) ? ".plat" : `.plat ${s}`))
        .join(",");
      saida += `${sel}{${corpo}}\n`;
    }
    i = j;
  }
  return saida;
}
