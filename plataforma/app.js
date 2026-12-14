// Central de Novos Negócios AUVP. Lê dados.json (gerado por scripts/build.py) e monta as seções.
(() => {
  "use strict";

  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const CHAVE_CLOSER = "auvp-closer";
  const CHAVE_TIME = "auvp-time";
  // Cada time vê a trilha que vende; sem time escolhido, vê tudo
  const TIMES = {
    escola: { nome: "Escola", trilha: "escola" },
    consultoria: { nome: "Consultoria", trilha: "capital" },
  };
  const estado = { dados: null, etapa: null, busca: "" };
  const time = () => (TIMES[localStorage.getItem(CHAVE_TIME)] ? localStorage.getItem(CHAVE_TIME) : "");
  const trilhaAtual = () => TIMES[time()]?.trilha || "todas";
  // Lacuna é um texto ou {nome, trilhas}, quando vale para uma trilha só
  const lacunasDaTrilha = (e) => (e.lacunas || []).filter((l) => trilhaAtual() === "todas" || !l.trilhas || l.trilhas.includes(trilhaAtual()));
  const nomeLacuna = (l) => (typeof l === "string" ? l : l.nome);
  const daTrilha = (doc) => trilhaAtual() === "todas" || doc.trilhas.includes(trilhaAtual());

  // ---------- utilidades

  function avisar(texto) {
    const el = $("#aviso");
    el.textContent = texto;
    el.hidden = false;
    clearTimeout(avisar.t);
    avisar.t = setTimeout(() => (el.hidden = true), 2200);
  }

  async function copiar(texto, msg = "Copiado") {
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      const t = document.createElement("textarea");
      t.value = texto;
      document.body.append(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    avisar(msg);
  }

  const closer = () => localStorage.getItem(CHAVE_CLOSER) || "";

  // Mesmas UTMs do documento + utm_content do closer, sem sobrescrever o que o link já tem
  function urlDoCloser(link) {
    const c = closer();
    if (!c || link.sem_utm) return link.url;
    const u = new URL(link.url);
    if (!u.searchParams.has("utm_content")) u.searchParams.set("utm_content", c);
    return u.toString();
  }
  const caminhoDoCloser = (doc, caminho) => (closer() && doc.personalizavel ? `c/${closer()}/${caminho}` : caminho);
  const qrDoCloser = (link) => (closer() && !link.sem_utm ? `c/${closer()}/${link.qr}` : link.qr);

  const trilhaChip = (t) => {
    const nome = estado.dados.trilhas[t]?.nome || t;
    return `<span class="chip chip--${esc(t)}">${esc(nome)}</span>`;
  };
  const etapaNome = (id) => {
    const i = estado.dados.etapas.findIndex((e) => e.id === id);
    return i < 0 ? id : `${i + 1}. ${estado.dados.etapas[i].nome}`;
  };
  const docPorId = (id) => estado.dados.documentos.find((d) => d.id === id);

  // Aviso para o time reportar erros ou pedir alterações ao time de Produto
  const AVISO_PRODUTO = `<p class="aviso-produto">Se encontrar alguma informação errada ou desatualizada nos documentos, avise o time de Produto (Armando, Ana Bia ou Daniel) e faremos a correção. Precisa de uma alteração ou de um material novo? É só falar com a gente também!</p>`;

  function abertura(titulo, texto, extra = "") {
    return `<section class="abertura"><div class="abertura__in">
      <h1>${esc(titulo)}</h1>
      ${texto ? `<p>${esc(texto)}</p>` : ""}${extra}
    </div></section>`;
  }

  // ---------- Jornada

  function telaJornada() {
    const { etapas, trilhas, documentos } = estado.dados;
    const visivel = (e) => trilhaAtual() === "todas" || e.trilhas.includes(trilhaAtual());
    if (!estado.etapa || !visivel(etapas.find((e) => e.id === estado.etapa))) {
      estado.etapa = (etapas.find(visivel) || etapas[0]).id;
    }
    const docsDaTrilha = (e) => e.documentos.filter((id) => docPorId(id) && daTrilha(docPorId(id)));

    const lista = `<ol class="etapas">${etapas.map((e, i) => {
      const n = docsDaTrilha(e).length;
      return `<li class="etapa ${visivel(e) ? "" : "apagada"}"><button type="button" data-etapa="${esc(e.id)}" aria-pressed="${e.id === estado.etapa}" ${visivel(e) ? "" : "disabled"}>
        <span class="n">${String(i + 1).padStart(2, "0")}</span>
        <span class="nome">${esc(e.nome)}</span>
        <span class="qtd">${n ? `<b>${n}</b> documento${n > 1 ? "s" : ""}` : "Sem documento"}${lacunasDaTrilha(e).length ? `<br>${lacunasDaTrilha(e).length} sem material` : ""}</span>
      </button></li>`;
    }).join("")}</ol>`;

    const e = etapas.find((x) => x.id === estado.etapa);
    const docs = docsDaTrilha(e).map(docPorId).filter(Boolean);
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
      ${docs.length ? `<section class="secao"><h2>Documentos desta etapa</h2><p class="sub">${closer() ? "Os links e QR Codes já saem com a sua identificação." : "Abra, baixe ou copie os links de cada material."}</p><div class="docs">${gradeDocs(docs)}</div></section>` : ""}
      ${e.fatos?.length ? `<section class="secao"><h2>Regras e números que você usa aqui</h2><div class="fatos-etapa" style="margin-top:16px">${e.fatos.map((f) => `<div class="fato-chip"><code>${esc(f.chave)}</code><strong>${esc(f.valor)}</strong></div>`).join("")}</div></section>` : ""}
      ${lacunasDaTrilha(e).length ? `<section class="secao"><h2>Ainda sem material</h2><p class="sub">Estes documentos desta etapa ainda não existem.</p><div class="lacunas">${lacunasDaTrilha(e).map((l) => `<div class="lacuna">${esc(nomeLacuna(l))}</div>`).join("")}</div></section>` : ""}`;

    return abertura("O material certo para cada etapa da venda",
      trilhaAtual() === "todas"
        ? "Escolha a etapa para ver o objetivo, quando o lead entra e sai dela e os documentos oficiais. Escolha o seu time no topo para ver só a sua trilha."
        : `Trilha ${trilhas[trilhaAtual()].nome}. Escolha a etapa para ver o objetivo, quando o lead entra e sai dela e os documentos oficiais.`,
      lista) + detalhe;
  }

  // ---------- Documentos

  // Grade: cards simples primeiro (2 por linha); se um sobrar sozinho, ocupa a linha toda.
  // Cards com lâminas avulsas vêm depois, sempre na largura toda.
  function gradeDocs(docs) {
    const simples = docs.filter((d) => !d.partes?.length);
    const sobra = simples.length % 2 === 1;
    return simples.map((d, i) => cartaoDoc(d, sobra && i === simples.length - 1)).join("") +
      docs.filter((d) => d.partes?.length).map((d) => cartaoDoc(d)).join("");
  }

  function cartaoDoc(doc, largo = false) {
    const arq = caminhoDoCloser(doc, doc.arquivo);
    const nomeArq = doc.arquivo.split("/").pop();
    const unico = !doc.externo && !doc.arquivo.endsWith("index.html");
    const aviso = closer() && doc.personalizavel && doc.pdf
      ? `<div class="alerta">O PDF não identifica as vendas como suas. Para isso, envie o HTML ou os links abaixo.</div>` : "";
    const desatualizado = doc.capa && !doc.impresso_em_dia
      ? `<div class="alerta">Este PDF ainda não tem as últimas atualizações. Prefira abrir a versão online ou enviar o link, e avise o time de Produto.</div>` : "";
    const links = doc.links.length ? `<details><summary>Links e QR Codes (${doc.links.length})</summary><ul class="links">${doc.links.map((l) => {
        const url = urlDoCloser(l);
        return `<li><span class="r">${esc(l.rotulo)}</span><span class="bs">
          <button class="btn" type="button" data-copiar="${esc(url)}">Copiar</button>
          <a class="btn" href="${esc(qrDoCloser(l))}" download="qr-${esc(doc.id)}-${esc(l.chave)}.png">QR</a></span>
          <span class="u">${esc(url)}</span></li>`;
      }).join("")}</ul></details>` : "";
    if (doc.partes?.length) {
      return `<article class="doc doc--partes">
        <div class="doc__topo">
          <div class="doc__info">
            <div class="chips">${doc.trilhas.map(trilhaChip).join("")}${doc.etapas.map((id) => `<span class="chip">${esc(etapaNome(id))}</span>`).join("")}</div>
            <h3>${esc(doc.nome)}</h3>
            <p class="publico">Para: ${esc(doc.publico)}</p>
            ${desatualizado}${aviso}
          </div>
          <p class="doc__todas">Todas em um arquivo:
            <a href="${esc(arq)}" target="_blank" rel="noopener">Abrir</a>
            ${doc.pdf ? `<a href="${esc(doc.pdf)}" download>PDF</a>` : ""}
            <a href="${esc(arq)}" download="${esc(nomeArq)}">HTML</a></p>
        </div>
        ${blocoPartes(doc)}
        ${links}
      </article>`;
    }
    return `<article class="doc${largo ? " doc--largo" : ""}">
      <a class="doc__capa" href="${esc(arq)}" target="_blank" rel="noopener" style="${doc.capa ? `background-image:url('${esc(doc.capa)}')` : ""}" aria-label="Abrir ${esc(doc.nome)}">${doc.capa ? "" : "<span>Sem miniatura</span>"}${doc.versao ? `<b class="doc__versao">${esc(doc.versao)}</b>` : ""}</a>
      <div class="doc__corpo">
        <div class="chips">${doc.trilhas.map(trilhaChip).join("")}${doc.etapas.map((id) => `<span class="chip">${esc(etapaNome(id))}</span>`).join("")}</div>
        <h3>${esc(doc.nome)}</h3>
        ${doc.descricao ? `<p>${esc(doc.descricao)}</p>` : ""}
        <p class="publico">Para: ${esc(doc.publico)}</p>
        ${desatualizado}${aviso}
        <div class="acoes">
          <a class="btn btn--ouro" href="${esc(arq)}" target="_blank" rel="noopener">Abrir</a>
          ${doc.pdf ? `<a class="btn" href="${esc(doc.pdf)}" download>Baixar PDF</a>` : ""}
          ${doc.externo ? `<button class="btn" type="button" data-copiar="${esc(doc.arquivo)}" data-msg="Link copiado">Copiar link</button>` : ""}
          ${unico ? `<a class="btn" href="${esc(arq)}" download="${esc(nomeArq)}">Baixar HTML</a>` : ""}
        </div>
      </div>
      ${links}
    </article>`;
  }

  // Cada lâmina em destaque, na largura toda do card
  function blocoPartes(doc) {
    return `<ul class="partes">${doc.partes.map((p) => {
      const arq = caminhoDoCloser(doc, p.arquivo);
      return `<li class="parte">
        <a class="parte__capa" href="${esc(arq)}" target="_blank" rel="noopener" style="${p.capa ? `background-image:url('${esc(p.capa)}')` : ""}" aria-label="Abrir ${esc(p.nome)}">${p.capa ? "" : "<span>Sem miniatura</span>"}</a>
        <div class="parte__corpo">
          <h4>${esc(p.nome)}</h4>
          <div class="parte__acoes">
            <a class="btn btn--ouro" href="${esc(arq)}" target="_blank" rel="noopener">Abrir</a>
            ${p.pdf ? `<a class="btn" href="${esc(p.pdf)}" download>PDF</a>` : ""}
            <a class="btn" href="${esc(arq)}" download="${esc(p.arquivo.split("/").pop())}">HTML</a>
          </div>
        </div>
      </li>`;
    }).join("")}</ul>`;
  }

  // Material em evidência no topo de Documentos (destaque: true no documentos.yml)
  function cartaoDestaque(doc) {
    return `<article class="destaque">
      <a class="destaque__capa" href="${esc(doc.arquivo)}" target="_blank" rel="noopener" style="${doc.capa ? `background-image:url('${esc(doc.capa)}')` : ""}" aria-label="Abrir ${esc(doc.nome)}">${doc.capa ? "" : "<span>Sem miniatura</span>"}</a>
      <div class="destaque__corpo">
        <div class="chips">${doc.trilhas.map(trilhaChip).join("")}${doc.etapas.map((id) => `<span class="chip">${esc(etapaNome(id))}</span>`).join("")}</div>
        <h2>${esc(doc.nome)}</h2>
        ${doc.descricao ? `<p>${esc(doc.descricao)}</p>` : ""}
        <p class="publico">Para: ${esc(doc.publico)}</p>
        <div class="acoes">
          <a class="btn btn--ouro" href="${esc(doc.arquivo)}" target="_blank" rel="noopener">Abrir apresentação</a>
          ${doc.externo ? `<button class="btn" type="button" data-copiar="${esc(doc.arquivo)}" data-msg="Link copiado">Copiar link</button>` : ""}
        </div>
      </div>
    </article>`;
  }

  function telaDocumentos() {
    const { closers } = estado.dados;
    const documentos = estado.dados.documentos.filter(daTrilha);
    const nome = closers.find((c) => c.id === closer())?.nome;
    const DESCRICAO = {
      escola: "A apresentação para conduzir a reunião, os guias da AUVP Escola e o onboarding de novos alunos. Abra, baixe o PDF ou copie os links e QR Codes, sempre na versão oficial e atualizada.",
      consultoria: "As lâminas de cada produto da AUVP Capital & Banking: consultoria, crédito, câmbio, seguros, wealth, corporate e ETFs. Abra, baixe o PDF ou copie os links e QR Codes, sempre na versão oficial e atualizada.",
    };
    const texto = nome
      ? `Personalizado para ${nome}: os links, QR Codes e arquivos que você enviar vão identificar as vendas como suas.`
      : closers.length
        ? "Escolha o seu nome no topo da página. Assim, os links e QR Codes que você enviar vão identificar as vendas como suas."
        : DESCRICAO[time()] || "A apresentação para conduzir a reunião, os guias da AUVP Escola, o onboarding de novos alunos e as lâminas de cada produto da AUVP Capital. Abra, baixe o PDF ou copie os links e QR Codes, sempre na versão oficial e atualizada.";
    return abertura("Materiais para enviar ao cliente", texto, AVISO_PRODUTO) +
      (documentos.some((d) => d.destaque) ? `<section class="secao">${documentos.filter((d) => d.destaque).map(cartaoDestaque).join("")}</section>` : "") +
      `<section class="secao"><div class="docs">${gradeDocs(documentos.filter((d) => !d.destaque))}</div></section>` +
      faltando();
  }

  // Com um time escolhido: os materiais que a jornada dele ainda não tem
  function faltando() {
    if (trilhaAtual() === "todas") return "";
    const itens = estado.dados.etapas
      .filter((e) => e.trilhas.includes(trilhaAtual()))
      .flatMap((e) => lacunasDaTrilha(e).map((l) => `<div class="lacuna">${esc(nomeLacuna(l))}<small>${esc(e.nome)}</small></div>`));
    return itens.length ? `<section class="secao"><h2>Ainda sem material</h2><p class="sub">Materiais que o time usa e que ainda vamos trazer para a Central. Tem um desses pronto? Mande para o time de Produto.</p><div class="lacunas">${itens.join("")}</div></section>` : "";
  }

  // ---------- Fatos

  function marcar(texto, termo) {
    const t = esc(texto);
    if (!termo) return t;
    const i = texto.toLowerCase().indexOf(termo);
    if (i < 0) return t;
    return esc(texto.slice(0, i)) + "<mark>" + esc(texto.slice(i, i + termo.length)) + "</mark>" + esc(texto.slice(i + termo.length));
  }

  function telaFatos() {
    const busca = `<div class="busca"><input id="busca" type="search" placeholder="Busque um fato: taxa, prazo, CNPJ, link, plano…" value="${esc(estado.busca)}" aria-label="Buscar fatos"><span id="contagem"></span></div>`;
    return abertura("Taxas, prazos, links e avisos oficiais",
      "Consulte aqui os valores e informações oficiais que aparecem nos materiais. Quando algo muda, todos os documentos são atualizados juntos, então o que você vê aqui é sempre a versão certa.", AVISO_PRODUTO + busca) +
      `<div id="lista-fatos"></div>`;
  }

  function listarFatos() {
    const alvo = $("#lista-fatos");
    if (!alvo) return;
    const termo = estado.busca.trim().toLowerCase();
    const fatos = estado.dados.fatos.filter((f) => !termo || f.chave.toLowerCase().includes(termo) || f.valor.toLowerCase().includes(termo));
    const grupos = {};
    for (const f of fatos) (grupos[f.arquivo] ||= []).push(f);
    $("#contagem").textContent = `${fatos.length} de ${estado.dados.fatos.length}`;
    alvo.innerHTML = Object.entries(grupos).map(([arq, lista]) => `
      <section class="grupo"><h2>${esc(lista[0].chave.split(".")[0])}<code>${esc(arq)}</code></h2>
      <table class="tabela"><thead><tr><th>Chave</th><th>Valor</th><th>Usado em</th><th></th></tr></thead><tbody>
      ${lista.map((f) => `<tr><td class="chave">${marcar(f.chave, termo)}</td><td class="valor">${marcar(f.valor, termo)}</td>
        <td class="usos">${f.usos.length ? `<div class="chips">${f.usos.map((id) => `<span class="chip">${esc(docPorId(id)?.nome || id)}</span>`).join("")}</div>` : '<span class="nada">Não aparece em documentos</span>'}</td>
        <td class="acao"><button class="btn" type="button" data-copiar="${esc(f.valor)}">Copiar</button></td></tr>`).join("")}
      </tbody></table></section>`).join("") || `<p class="secao">Nenhum fato com “${esc(estado.busca)}”. Tente um termo mais curto, como taxa, prazo, CNPJ ou o nome do produto.</p>`;
  }

  // ---------- Assistente

  function telaAssistente() {
    return abertura("Tire dúvidas com o Claude usando a base oficial",
      "O Claude responde com base nos materiais oficiais da AUVP: taxas, prazos, etapas da venda e todos os documentos. Assim, todo o time consulta as mesmas informações, sempre atualizadas.") +
      `<section class="secao"><ol class="passos">
        <li><span class="n">01</span><div><h3>Baixe a base de conhecimento</h3>
          <p>Arquivo único com tudo que o assistente precisa. Gerado em ${esc(new Date(estado.dados.gerado_em).toLocaleDateString("pt-BR"))}.</p>
          <a class="btn btn--ouro" href="conhecimento.md" download="CONHECIMENTO.md">Baixar base de conhecimento</a></div></li>
        <li><span class="n">02</span><div><h3>Crie um Projeto no claude.ai</h3>
          <p>Em claude.ai, crie um Projeto (por exemplo, “Closers AUVP”), cole as instruções abaixo e anexe o arquivo da base de conhecimento (CONHECIMENTO.md) em Conhecimento do projeto.</p>
          <pre class="prompt" id="prompt">Carregando…</pre>
          <button class="btn" type="button" id="copiar-prompt">Copiar instruções</button></div></li>
        <li><span class="n">03</span><div><h3>Pergunte</h3>
          <p>O assistente responde só com as informações oficiais, mostra de onde veio cada número e avisa quando um assunto ainda não está definido.</p>
          <ul class="exemplos">${[
            "Qual a taxa mínima do crédito com garantia de imóvel e qual o aviso legal?",
            "O lead tem R$ 500 mil e quer viver de renda. O que eu envio e em que etapa?",
            "Escreva uma mensagem de WhatsApp apresentando o Guia da Escola para quem nunca investiu.",
          ].map((p) => `<li><span>${esc(p)}</span><button class="btn" type="button" data-copiar="${esc(p)}" data-msg="Pergunta copiada">Copiar</button></li>`).join("")}</ul></div></li>
        <li><span class="n">04</span><div><h3>Mantenha atualizado</h3>
          <p>Quando houver atualização nos materiais, baixe a base de conhecimento de novo e troque o arquivo anexado no Projeto.</p></div></li>
      </ol></section>`;
  }

  async function carregarPrompt() {
    const el = $("#prompt");
    if (!el) return;
    const txt = await fetch("prompt.md", { cache: "no-cache" }).then((r) => r.text());
    const instrucoes = txt.split(/\n---\n/).slice(1).join("\n---\n").trim() || txt;
    el.textContent = instrucoes;
    $("#copiar-prompt").onclick = () => copiar(instrucoes, "Instruções copiadas");
  }

  // ---------- roteamento

  function escolherTime(t) {
    TIMES[t] ? localStorage.setItem(CHAVE_TIME, t) : localStorage.removeItem(CHAVE_TIME);
    document.querySelectorAll("[data-time]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.time === time())));
  }

  const TELAS = { jornada: telaJornada, documentos: telaDocumentos, fatos: telaFatos, assistente: telaAssistente };

  function render() {
    const aba = (location.hash.slice(1) || "documentos").split("/")[0];
    const tela = TELAS[aba] ? aba : "documentos";
    document.querySelectorAll(".abas a").forEach((a) => (a.dataset.aba === tela ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    $("#conteudo").innerHTML = TELAS[tela]();
    if (tela === "fatos") listarFatos();
    if (tela === "assistente") carregarPrompt();
  }

  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-copiar],[data-time],[data-etapa]");
    if (!b) return;
    if (b.dataset.copiar !== undefined) return copiar(b.dataset.copiar, b.dataset.msg || "Copiado");
    if (b.dataset.time !== undefined) { escolherTime(b.dataset.time); render(); }
    if (b.dataset.etapa) { estado.etapa = b.dataset.etapa; render(); }
  });
  document.addEventListener("input", (ev) => {
    if (ev.target.id === "busca") { estado.busca = ev.target.value; listarFatos(); }
  });
  window.addEventListener("hashchange", render);

  async function iniciar() {
    try {
      estado.dados = await fetch("dados.json", { cache: "no-cache" }).then((r) => r.json());
    } catch {
      $("#conteudo").innerHTML = '<div class="carregando"><p>Não conseguimos carregar a página. Confira a sua internet e tente de novo. Se não resolver, saia e entre de novo com a senha.</p><button class="btn btn--ouro" type="button" onclick="location.reload()">Tentar de novo</button></div>';
      return;
    }
    // ?time=consultoria (ou escola) abre já no time, para mandar o link a cada equipe
    const pedido = new URLSearchParams(location.search).get("time");
    if (pedido !== null) {
      escolherTime(pedido);
      history.replaceState(null, "", location.pathname + location.hash);
    }
    $("#time").innerHTML = [["", "Todos"], ...Object.entries(TIMES).map(([id, t]) => [id, t.nome])]
      .map(([id, nome]) => `<button type="button" data-time="${id}" aria-pressed="${id === time()}">${esc(nome)}</button>`).join("");
    const { closers, gerado_em } = estado.dados;
    if (closers.length) {
      const sel = $("#closer");
      sel.insertAdjacentHTML("beforeend", closers.map((c) => `<option value="${esc(c.id)}">${esc(c.nome)}</option>`).join(""));
      if (!closers.some((c) => c.id === closer())) localStorage.removeItem(CHAVE_CLOSER);
      sel.value = closer();
      sel.onchange = () => { sel.value ? localStorage.setItem(CHAVE_CLOSER, sel.value) : localStorage.removeItem(CHAVE_CLOSER); render(); };
      $("#closer-caixa").hidden = false;
    } else {
      localStorage.removeItem(CHAVE_CLOSER);
    }
    // Sem a Vercel não há login (e /sair não existe): no servidor local o botão só avisa
    if (["localhost", "127.0.0.1"].includes(location.hostname)) {
      $(".sair").onclick = (ev) => { ev.preventDefault(); avisar("Sair só funciona no site publicado, onde há senha."); };
    }
    $("#gerado").textContent = `Atualizado em ${new Date(gerado_em).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}`;
    render();
  }

  iniciar();
})();
