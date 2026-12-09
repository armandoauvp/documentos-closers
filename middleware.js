// Protege toda a plataforma com uma senha única, na Vercel.
// Configure em Project Settings > Environment Variables:
//   PLATAFORMA_SENHA  obrigatória. Sem ela, o site fica bloqueado.
// Quem acerta a senha recebe um cookie válido por 30 dias. Trocar a senha desconecta todo mundo.
import { next } from "@vercel/functions";

export const config = { matcher: "/:path*" };

const COOKIE = "auvp_sessao";
const VALIDADE = 60 * 60 * 24 * 30;
// Arquivos que a tela de entrada usa; não têm nada sigiloso
const LIVRES = ["/assets/favicon.svg", "/assets/logo-auvp.svg", "/assets/fontes/"];

async function tokenDa(senha) {
  const dados = new TextEncoder().encode(`central-closers-auvp:${senha}`);
  const hash = await crypto.subtle.digest("SHA-256", dados);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Comparação em tempo constante, para não vazar o valor pelo tempo de resposta
function iguais(a, b) {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  let dif = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) dif |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return dif === 0;
}

function cookieDe(request) {
  const m = (request.headers.get("cookie") || "").match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  return m ? m[1] : "";
}

// Só aceita voltar para um caminho do próprio site
function destinoSeguro(valor) {
  return typeof valor === "string" && valor.startsWith("/") && !valor.startsWith("//") ? valor : "/";
}

const SEM_CACHE = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };

function telaEntrada(destino, erro = "", status = 200) {
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Entrar · Central dos Closers AUVP</title>
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<style>
@font-face{font-family:'Anek Latin';font-weight:700;src:url(/assets/fontes/anek-latin-700.woff2) format('woff2')}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0D0D0F;color:#fff;font:400 15px/1.5 'Segoe UI',system-ui,sans-serif;padding:24px}
.caixa{width:100%;max-width:380px;background:#17171B;border:1px solid #26262B;border-top:2px solid #EFBF4E;padding:36px 32px}
.logo{display:block;flex:none;width:110px;height:21px;background:#EFBF4E;-webkit-mask:url(/assets/logo-auvp.svg) no-repeat left/contain;mask:url(/assets/logo-auvp.svg) no-repeat left/contain}
.cabeca{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:32px}
.sobre{font:700 11px/1 'Anek Latin',sans-serif;text-align:right;letter-spacing:.2em;text-transform:uppercase;color:#EFBF4E}
h1{margin:0 0 24px;font:700 26px/1.15 'Anek Latin',sans-serif}
label{display:block;font:700 10px/1 'Anek Latin',sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#A1A1AA;margin-bottom:8px}
input{width:100%;padding:12px 14px;background:#0D0D0F;border:1px solid #3F3F46;color:#fff;font:inherit}
input:focus{outline:2px solid #EFBF4E;outline-offset:1px;border-color:#EFBF4E}
button{margin-top:16px;width:100%;padding:13px;border:0;background:#EFBF4E;color:#18181B;font:700 15px 'Anek Latin',sans-serif;cursor:pointer}
button:hover{background:#F5CF73}
.erro{margin:0 0 16px;padding:10px 12px;border-left:2px solid #F87171;background:#2A1515;color:#FCA5A5;font-size:14px}
</style></head><body>
<form class="caixa" method="post" action="/entrar">
<div class="cabeca"><span class="logo" role="img" aria-label="AUVP"></span><span class="sobre">Central dos Closers</span></div>
<h1>Acesso do time comercial</h1>
${erro ? `<p class="erro" role="alert">${esc(erro)}</p>` : ""}
<label for="senha">Senha</label>
<input id="senha" name="senha" type="password" autocomplete="current-password" required autofocus>
<input type="hidden" name="voltar" value="${esc(destino)}">
<button type="submit">Entrar</button>
</form></body></html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", ...SEM_CACHE } });
}

export default async function middleware(request) {
  const senha = process.env.PLATAFORMA_SENHA;
  if (!senha) {
    return new Response("Plataforma bloqueada: configure PLATAFORMA_SENHA na Vercel.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...SEM_CACHE },
    });
  }

  const url = new URL(request.url);
  const caminho = url.pathname;
  if (LIVRES.some((p) => (p.endsWith("/") ? caminho.startsWith(p) : caminho === p))) return next();

  const token = await tokenDa(senha);

  if (caminho === "/entrar") {
    if (request.method !== "POST") return telaEntrada(destinoSeguro(url.searchParams.get("voltar")));
    let form;
    try {
      form = await request.formData();
    } catch {
      return telaEntrada("/", "Não foi possível ler a senha. Tente de novo.", 400);
    }
    const voltar = destinoSeguro(form.get("voltar"));
    if (!iguais(String(form.get("senha") || ""), senha)) return telaEntrada(voltar, "Senha incorreta.", 401);
    return new Response(null, {
      status: 303,
      headers: {
        Location: voltar,
        "Set-Cookie": `${COOKIE}=${token}; Path=/; Max-Age=${VALIDADE}; HttpOnly; Secure; SameSite=Lax`,
        ...SEM_CACHE,
      },
    });
  }

  if (caminho === "/sair") {
    return new Response(null, {
      status: 303,
      headers: { Location: "/entrar", "Set-Cookie": `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`, ...SEM_CACHE },
    });
  }

  if (iguais(cookieDe(request), token)) return next({ headers: { "X-Robots-Tag": "noindex, nofollow" } });

  // Páginas vão para a tela de entrada; arquivos (dados.json, PDFs) recebem 401
  const pagina = request.method === "GET" && (request.headers.get("accept") || "").includes("text/html");
  if (pagina) {
    return new Response(null, {
      status: 303,
      headers: { Location: `/entrar?voltar=${encodeURIComponent(caminho + url.search)}`, ...SEM_CACHE },
    });
  }
  return new Response("Acesso restrito ao time comercial da AUVP.", {
    status: 401,
    headers: { "Content-Type": "text/plain; charset=utf-8", ...SEM_CACHE },
  });
}
