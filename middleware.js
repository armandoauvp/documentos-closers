// Protege toda a plataforma com usuário e senha (HTTP Basic), na Vercel.
// Configure em Project Settings > Environment Variables:
//   PLATAFORMA_SENHA    obrigatória. Sem ela, o site fica bloqueado.
//   PLATAFORMA_USUARIO  opcional (padrão: closer)
import { next } from "@vercel/functions";

export const config = { matcher: "/:path*" };

// Comparação em tempo constante, para não vazar a senha pelo tempo de resposta
function iguais(a, b) {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  let dif = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) dif |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return dif === 0;
}

const negar = (texto, status = 401) =>
  new Response(texto, {
    status,
    headers: {
      "WWW-Authenticate": 'Basic realm="Central dos Closers AUVP", charset="UTF-8"',
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });

export default function middleware(request) {
  const senha = process.env.PLATAFORMA_SENHA;
  if (!senha) return negar("Plataforma bloqueada: configure PLATAFORMA_SENHA na Vercel.", 503);
  const usuario = process.env.PLATAFORMA_USUARIO || "closer";

  const auth = request.headers.get("authorization") || "";
  if (auth.startsWith("Basic ")) {
    try {
      const [u, ...resto] = atob(auth.slice(6)).split(":");
      if (iguais(u, usuario) && iguais(resto.join(":"), senha)) {
        return next({ headers: { "X-Robots-Tag": "noindex, nofollow" } });
      }
    } catch {
      // credencial malformada: cai no 401
    }
  }
  return negar("Acesso restrito ao time comercial da AUVP.");
}
