// Telas da Central, com a mesma marcação de plataforma/app.js (que roda no navegador e lê o
// dados.json). Aqui as funções recebem o estado pronto, para cada quadro do vídeo ser
// determinístico. Ao mudar app.js, espelhe a mudança aqui.
import { staticFile } from "remotion";
import dadosJson from "../../public/plataforma/dados.json";
import promptJson from "../../public/plataforma/prompt.json";

type Link = { rotulo: string; url: string; chave: string };
type Parte = { id: string; nome: string; capa?: string };
type Doc = {
  id: string;
  nome: string;
  descricao?: string;
  publico: string;
  capa?: string;
  pdf?: string;
  externo?: string;
  destaque?: boolean;
  versao?: string;
  arquivo: string;
  etapas: string[];
  trilhas: string[];
  links: Link[];
  partes?: Parte[];
};
type Etapa = {
  id: string;
  nome: string;
  trilhas: string[];
  objetivo: string;
  entrada: string;
  saida: string;
  dica?: string;
  lacunas?: string[];
  documentos: string[];
  fatos?: { chave: string; valor: string }[];
};
type Fato = { chave: string; valor: string; arquivo: string; usos: string[] };
type Dados = {
  gerado_em: string;
  trilhas: Record<string, { nome: string }>;
  etapas: Etapa[];
  documentos: Doc[];
  fatos: Fato[];
};

export const dados = dadosJson as unknown as Dados;

export type Aba = "documentos" | "jornada" | "fatos" | "assistente";
export type Estado = {
  aba: Aba;
  trilha: string;
  etapa: string;
  busca: string;
  abertos: string[]; // ids dos documentos com "Links e QR Codes" aberto
};

export const ESTADO_INICIAL: Estado = { aba: "documentos", trilha: "todas", etapa: "1-primeiro-contato", busca: "", abertos: [] };

export const capas = (): string[] => {
  const lista = dados.documentos.flatMap((d) => [d.capa, ...(d.partes || []).map((p) => p.capa)]);
  return lista.filter((x): x is string => Boolean(x)).map(arquivo);
};

const arquivo = (caminho: string) => staticFile(`plataforma/${caminho}`);
const esc = (x: unknown) =>
  String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
const docPorId = (id: string) => dados.documentos.find((d) => d.id === id);
const trilhaChip = (t: string) => `<span class="chip chip--${esc(t)}">${esc(dados.trilhas[t]?.nome || t)}</span>`;
const etapaNome = (id: string) => {
  const i = dados.etapas.findIndex((e) => e.id === id);
  return i < 0 ? id : `${i + 1}. ${dados.etapas[i].nome}`;
};
const chipsDoc = (doc: Doc) =>
  `<div class="chips">${doc.trilhas.map(trilhaChip).join("")}${doc.etapas.map((id) => `<span class="chip">${esc(etapaNome(id))}</span>`).join("")}</div>`;
const fundo = (capa?: string) => (capa ? `background-image:url('${esc(arquivo(capa))}')` : "");

const AVISO_PRODUTO = `<p class="aviso-produto">Se encontrar alguma informação errada ou desatualizada nos documentos, avise o time de Produto (Armando, Ana Bia ou Daniel) e faremos a correção. Precisa de uma alteração ou de um material novo? É só falar com a gente também!</p>`;

function abertura(titulo: string, texto: string, extra = "") {
  return `<section class="abertura"><div class="abertura__in">
    <h1>${esc(titulo)}</h1>
    ${texto ? `<p>${esc(texto)}</p>` : ""}${extra}
  </div></section>`;
}

// ---------- Jornada

function telaJornada(estado: Estado) {
  const { etapas, trilhas } = dados;
  const visivel = (e: Etapa) => estado.trilha === "todas" || e.trilhas.includes(estado.trilha);
  const e = etapas.find((x) => x.id === estado.etapa && visivel(x)) || etapas.find(visivel) || etapas[0];
  const docsDaTrilha = (x: Etapa) =>
    x.documentos.filter((id) => estado.trilha === "todas" || docPorId(id)?.trilhas.includes(estado.trilha));

  const filtros = `<div class="filtros" role="group" aria-label="Trilha">
    <button class="filtro" data-trilha="todas" aria-pressed="${estado.trilha === "todas"}">Todas as trilhas</button>
    ${Object.entries(trilhas).map(([id, t]) => `<button class="filtro" data-trilha="${esc(id)}" aria-pressed="${estado.trilha === id}">${esc(t.nome)}</button>`).join("")}
  </div>`;

  const lista = `<ol class="etapas">${etapas
    .map((x, i) => {
      const n = docsDaTrilha(x).length;
      return `<li class="etapa ${visivel(x) ? "" : "apagada"}"><button type="button" data-etapa="${esc(x.id)}" aria-pressed="${x.id === e.id}">
        <span class="n">${String(i + 1).padStart(2, "0")}</span>
        <span class="nome">${esc(x.nome)}</span>
        <span class="qtd">${n ? `<b>${n}</b> documento${n > 1 ? "s" : ""}` : "Sem documento"}${x.lacunas?.length ? `<br>${x.lacunas.length} sem material` : ""}</span>
      </button></li>`;
    })
    .join("")}</ol>`;

  const docs = docsDaTrilha(e).map(docPorId).filter((d): d is Doc => Boolean(d));
  const detalhe = `
    <section class="secao">
      <h2 style="font-size:30px">${esc(e.nome)}</h2>
      <p class="etapa-info">Etapa ${etapas.indexOf(e) + 1} de ${etapas.length}, nas trilhas ${e.trilhas.map((t) => esc(trilhas[t].nome)).join(" e ")}.</p>
      <div class="detalhe">
        <div class="criterio"><h3>Objetivo</h3><p>${esc(e.objetivo)}</p></div>
        <div class="criterio"><h3>Entra quando</h3><p>${esc(e.entrada)}</p></div>
        <div class="criterio"><h3>Sai quando</h3><p>${esc(e.saida)}</p></div>
      </div>
      ${e.dica ? `<div class="dica"><b>Como usar.</b> ${esc(e.dica)}</div>` : ""}
    </section>
    ${docs.length ? `<section class="secao docs-etapa"><h2>Documentos desta etapa</h2><p class="sub">Abra, baixe ou copie os links de cada material.</p><div class="docs">${gradeDocs(docs, estado)}</div></section>` : ""}
    ${e.fatos?.length ? `<section class="secao"><h2>Regras e números que você usa aqui</h2><div class="fatos-etapa" style="margin-top:16px">${e.fatos.map((f) => `<div class="fato-chip"><code>${esc(f.chave)}</code><strong>${esc(f.valor)}</strong></div>`).join("")}</div></section>` : ""}
    ${e.lacunas?.length ? `<section class="secao"><h2>Ainda sem material</h2><p class="sub">Estes documentos desta etapa ainda não existem.</p><div class="lacunas">${e.lacunas.map((l) => `<div class="lacuna">${esc(l)}</div>`).join("")}</div></section>` : ""}`;

  return (
    abertura(
      "O material certo para cada etapa da venda",
      "Escolha a trilha e a etapa para ver o objetivo, quando o lead entra e sai dela e os documentos oficiais.",
      filtros + lista,
    ) + detalhe
  );
}

// ---------- Documentos

function gradeDocs(docs: Doc[], estado: Estado) {
  const simples = docs.filter((d) => !d.partes?.length);
  const sobra = simples.length % 2 === 1;
  return (
    simples.map((d, i) => cartaoDoc(d, estado, sobra && i === simples.length - 1)).join("") +
    docs.filter((d) => d.partes?.length).map((d) => cartaoDoc(d, estado)).join("")
  );
}

function cartaoDoc(doc: Doc, estado: Estado, largo = false) {
  const unico = !doc.externo && !doc.arquivo.endsWith("index.html");
  const links = doc.links.length
    ? `<details ${estado.abertos.includes(doc.id) ? "open" : ""} data-doc="${esc(doc.id)}"><summary>Links e QR Codes (${doc.links.length})</summary><ul class="links">${doc.links
        .map(
          (l) => `<li><span class="r">${esc(l.rotulo)}</span><span class="bs">
          <button class="btn" type="button">Copiar</button>
          <a class="btn">QR</a></span>
          <span class="u">${esc(l.url)}</span></li>`,
        )
        .join("")}</ul></details>`
    : "";
  if (doc.partes?.length) {
    return `<article class="doc doc--partes" data-doc="${esc(doc.id)}">
      <div class="doc__topo">
        <div class="doc__info">
          ${chipsDoc(doc)}
          <h3>${esc(doc.nome)}</h3>
          <p class="publico">Para: ${esc(doc.publico)}</p>
        </div>
        <p class="doc__todas">Todas em um arquivo: <a>Abrir</a> ${doc.pdf ? "<a>PDF</a>" : ""} <a>HTML</a></p>
      </div>
      <ul class="partes">${(doc.partes || [])
        .map(
          (p) => `<li class="parte" data-parte="${esc(p.id)}">
          <a class="parte__capa" style="${fundo(p.capa)}"></a>
          <div class="parte__corpo">
            <h4>${esc(p.nome)}</h4>
            <div class="parte__acoes"><a class="btn btn--ouro">Abrir</a><a class="btn">PDF</a><a class="btn">HTML</a></div>
          </div>
        </li>`,
        )
        .join("")}</ul>
      ${links}
    </article>`;
  }
  return `<article class="doc${largo ? " doc--largo" : ""}" data-doc="${esc(doc.id)}">
    <a class="doc__capa" style="${fundo(doc.capa)}">${doc.versao ? `<b class="doc__versao">${esc(doc.versao)}</b>` : ""}</a>
    <div class="doc__corpo">
      ${chipsDoc(doc)}
      <h3>${esc(doc.nome)}</h3>
      ${doc.descricao ? `<p>${esc(doc.descricao)}</p>` : ""}
      <p class="publico">Para: ${esc(doc.publico)}</p>
      <div class="acoes">
        <a class="btn btn--ouro">Abrir</a>
        ${doc.pdf ? `<a class="btn">Baixar PDF</a>` : ""}
        ${doc.externo ? `<button class="btn" type="button">Copiar link</button>` : ""}
        ${unico ? `<a class="btn">Baixar HTML</a>` : ""}
      </div>
    </div>
    ${links}
  </article>`;
}

function cartaoDestaque(doc: Doc) {
  return `<article class="destaque" data-doc="${esc(doc.id)}">
    <a class="destaque__capa" style="${fundo(doc.capa)}"></a>
    <div class="destaque__corpo">
      ${chipsDoc(doc)}
      <h2>${esc(doc.nome)}</h2>
      ${doc.descricao ? `<p>${esc(doc.descricao)}</p>` : ""}
      <p class="publico">Para: ${esc(doc.publico)}</p>
      <div class="acoes">
        <a class="btn btn--ouro">Abrir apresentação</a>
        ${doc.externo ? `<button class="btn copiar-link" type="button">Copiar link</button>` : ""}
      </div>
    </div>
  </article>`;
}

function telaDocumentos(estado: Estado) {
  const { documentos } = dados;
  const texto =
    "A apresentação para conduzir a reunião, os guias da AUVP Escola, o onboarding de novos alunos e as lâminas de cada produto da AUVP Capital. Abra, baixe o PDF ou copie os links e QR Codes, sempre na versão oficial e atualizada.";
  return (
    abertura("Materiais para enviar ao cliente", texto, AVISO_PRODUTO) +
    `<section class="secao">${documentos.filter((d) => d.destaque).map(cartaoDestaque).join("")}</section>` +
    `<section class="secao"><div class="docs">${gradeDocs(documentos.filter((d) => !d.destaque), estado)}</div></section>`
  );
}

// ---------- Fatos

function marcar(texto: string, termo: string) {
  const i = termo ? texto.toLowerCase().indexOf(termo) : -1;
  if (i < 0) return esc(texto);
  return esc(texto.slice(0, i)) + "<mark>" + esc(texto.slice(i, i + termo.length)) + "</mark>" + esc(texto.slice(i + termo.length));
}

function telaFatos(estado: Estado) {
  const termo = estado.busca.trim().toLowerCase();
  const fatos = dados.fatos.filter((f) => !termo || f.chave.toLowerCase().includes(termo) || f.valor.toLowerCase().includes(termo));
  const grupos: Record<string, Fato[]> = {};
  for (const f of fatos) (grupos[f.arquivo] ||= []).push(f);
  const busca = `<div class="busca"><input id="busca" type="search" placeholder="Busque um fato: taxa, prazo, CNPJ, link, plano…" value="${esc(estado.busca)}"><span id="contagem">${fatos.length} de ${dados.fatos.length}</span></div>`;
  const lista = Object.entries(grupos)
    .map(
      ([arq, itens]) => `
    <section class="grupo"><h2>${esc(itens[0].chave.split(".")[0])}<code>${esc(arq)}</code></h2>
    <table class="tabela"><thead><tr><th>Chave</th><th>Valor</th><th>Usado em</th><th></th></tr></thead><tbody>
    ${itens
      .map(
        (f) => `<tr data-chave="${esc(f.chave)}"><td class="chave">${marcar(f.chave, termo)}</td><td class="valor">${marcar(f.valor, termo)}</td>
      <td class="usos">${f.usos.length ? `<div class="chips">${f.usos.map((id) => `<span class="chip">${esc(docPorId(id)?.nome || id)}</span>`).join("")}</div>` : '<span class="nada">Não aparece em documentos</span>'}</td>
      <td class="acao"><button class="btn" type="button">Copiar</button></td></tr>`,
      )
      .join("")}
    </tbody></table></section>`,
    )
    .join("");
  return (
    abertura(
      "Taxas, prazos, links e avisos oficiais",
      "Consulte aqui os valores e informações oficiais que aparecem nos materiais. Quando algo muda, todos os documentos são atualizados juntos, então o que você vê aqui é sempre a versão certa.",
      AVISO_PRODUTO + busca,
    ) + `<div id="lista-fatos">${lista}</div>`
  );
}

// ---------- Assistente

function telaAssistente() {
  const exemplos = [
    "Qual a taxa mínima do crédito com garantia de imóvel e qual o aviso legal?",
    "O lead tem R$ 500 mil e quer viver de renda. O que eu envio e em que etapa?",
    "Escreva uma mensagem de WhatsApp apresentando o Guia da Escola para quem nunca investiu.",
  ];
  return (
    abertura(
      "Tire dúvidas com o Claude usando a base oficial",
      "O Claude responde com base nos materiais oficiais da AUVP: taxas, prazos, etapas da venda e todos os documentos. Assim, todo o time consulta as mesmas informações, sempre atualizadas.",
    ) +
    `<section class="secao"><ol class="passos">
      <li><span class="n">01</span><div><h3>Baixe a base de conhecimento</h3>
        <p>Arquivo único com tudo que o assistente precisa. Gerado em ${esc(new Date(dados.gerado_em).toLocaleDateString("pt-BR"))}.</p>
        <a class="btn btn--ouro">Baixar base de conhecimento</a></div></li>
      <li><span class="n">02</span><div><h3>Crie um Projeto no claude.ai</h3>
        <p>Em claude.ai, crie um Projeto (por exemplo, “Closers AUVP”), cole as instruções abaixo e anexe o arquivo da base de conhecimento (CONHECIMENTO.md) em Conhecimento do projeto.</p>
        <pre class="prompt">${esc(promptJson.texto)}</pre>
        <button class="btn" type="button">Copiar instruções</button></div></li>
      <li class="passo-perguntas"><span class="n">03</span><div><h3>Pergunte</h3>
        <p>O assistente responde só com as informações oficiais, mostra de onde veio cada número e avisa quando um assunto ainda não está definido.</p>
        <ul class="exemplos">${exemplos.map((p) => `<li><span>${esc(p)}</span><button class="btn" type="button">Copiar</button></li>`).join("")}</ul></div></li>
      <li><span class="n">04</span><div><h3>Mantenha atualizado</h3>
        <p>Quando houver atualização nos materiais, baixe a base de conhecimento de novo e troque o arquivo anexado no Projeto.</p></div></li>
    </ol></section>`
  );
}

export function tela(estado: Estado): string {
  if (estado.aba === "jornada") return telaJornada(estado);
  if (estado.aba === "fatos") return telaFatos(estado);
  if (estado.aba === "assistente") return telaAssistente();
  return telaDocumentos(estado);
}

export const geradoEm = () =>
  `Atualizado em ${new Date(dados.gerado_em).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}`;
